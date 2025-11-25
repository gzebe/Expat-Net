
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import PostCard from './components/PostCard';
import ExpatGuide from './components/ExpatGuide';
import QASection from './components/QASection';
import MarketplaceSection from './components/MarketplaceSection';
import ProfileSection from './components/ProfileSection';
import PaymentModal from './components/PaymentModal';
import AdCreator from './components/AdCreator';
import AuthModal from './components/AuthModal'; // Import AuthModal
import { CameraIcon, MapPinIcon, UserIcon, CheckBadgeIcon, StarIcon, MegaphoneIcon } from './components/Icons';
import { CURRENT_USER, INITIAL_POSTS, INITIAL_QUESTIONS, INITIAL_MARKETPLACE_ITEMS, MOCK_GOOGLE_REVIEWS } from './constants';
import { ViewState, Post, Question, User, MarketplaceItem } from './types';
import { generateLocalTips } from './services/geminiService';
import { supabase, isSupabaseConfigured } from './services/supabaseClient';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.FEED);
  const [currentUser, setCurrentUser] = useState<User | null>(null); // Nullable until auth
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
  const [marketItems, setMarketItems] = useState<MarketplaceItem[]>(INITIAL_MARKETPLACE_ITEMS);
  const [newPostContent, setNewPostContent] = useState('');
  const [localTips, setLocalTips] = useState<string>('');
  const [loadingTips, setLoadingTips] = useState(false);
  
  // Modals
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isAdCreatorOpen, setIsAdCreatorOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // Auth Initialization
  useEffect(() => {
    const initAuth = async () => {
      if (!isSupabaseConfigured() || !supabase) {
        // Fallback to Mock User if Supabase isn't set up
        console.warn("Supabase not configured. Using Mock Data.");
        setCurrentUser(CURRENT_USER);
        return;
      }

      // Check active session
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        // Fetch Profile from DB
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();
        
        if (profile) {
          setCurrentUser({
            id: profile.id,
            name: profile.name,
            email: session.user.email,
            avatar: profile.avatar || 'https://ui-avatars.com/api/?name=' + profile.name,
            location: profile.location || 'Global',
            origin: profile.origin || 'Unknown',
            bio: profile.bio || '',
            isPremium: profile.is_premium || false,
            reviews: [] 
          } as unknown as User);
        }
      } else {
        setShowAuthModal(true);
      }

      // Listen for changes
      const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
         if (session) {
            const { data: profile } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', session.user.id)
              .single();
            
            if (profile) {
               setCurrentUser({
                id: profile.id,
                name: profile.name,
                avatar: profile.avatar,
                location: profile.location,
                origin: profile.origin,
                bio: profile.bio,
                isPremium: profile.is_premium,
                reviews: []
               } as unknown as User);
               setShowAuthModal(false);
            }
         } else {
            setCurrentUser(null);
            setShowAuthModal(true);
         }
      });

      return () => subscription.unsubscribe();
    };

    initAuth();
  }, []);

  // Effect to load tips for user's location
  useEffect(() => {
    if (currentUser) {
      const loadTips = async () => {
        setLoadingTips(true);
        const tips = await generateLocalTips(currentUser.location);
        setLocalTips(tips);
        setLoadingTips(false);
      };
      loadTips();
    }
  }, [currentUser]); // Only run when user is ready

  const handleCreatePost = () => {
    if (!newPostContent.trim() || !currentUser) return;

    const newPost: Post = {
      id: Date.now().toString(),
      author: currentUser,
      content: newPostContent,
      likes: 0,
      comments: [],
      timestamp: 'Just now',
      tags: ['NewInTown'],
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
  };

  // Q&A Handlers
  const handleAddQuestion = (title: string, content: string) => {
    if (!currentUser) return;
    const newQuestion: Question = {
      id: `q-${Date.now()}`,
      author: currentUser,
      title,
      content,
      answers: [],
      timestamp: 'Just now',
      tags: ['Question'],
      location: currentUser.location,
      views: 1
    };
    setQuestions([newQuestion, ...questions]);
  };

  const handleAddAnswer = (questionId: string, content: string) => {
    if (!currentUser) return;
    setQuestions(prevQuestions => prevQuestions.map(q => {
      if (q.id === questionId) {
        return {
          ...q,
          answers: [
            ...q.answers,
            {
              id: `a-${Date.now()}`,
              author: currentUser,
              content,
              upvotes: 0,
              timestamp: 'Just now'
            }
          ]
        };
      }
      return q;
    }));
  };

  const handleUpvoteAnswer = (questionId: string, answerId: string) => {
    setQuestions(prevQuestions => prevQuestions.map(q => {
      if (q.id === questionId) {
        return {
          ...q,
          answers: q.answers.map(a => {
            if (a.id === answerId) {
              const isUpvoted = a.isUpvotedByCurrentUser;
              return {
                ...a,
                upvotes: isUpvoted ? a.upvotes - 1 : a.upvotes + 1,
                isUpvotedByCurrentUser: !isUpvoted
              };
            }
            return a;
          }).sort((a, b) => b.upvotes - a.upvotes) // Re-sort by upvotes
        };
      }
      return q;
    }));
  };

  // Marketplace Handlers
  const handleAddMarketItem = (itemData: Omit<MarketplaceItem, 'id' | 'seller' | 'timestamp' | 'distanceKm'>) => {
    if (!currentUser) return;
    const newItem: MarketplaceItem = {
        ...itemData,
        id: `m-${Date.now()}`,
        seller: currentUser,
        timestamp: 'Just now',
        distanceKm: 0 // Selling from own location
    };
    setMarketItems([newItem, ...marketItems]);
  };

  const handleUpgrade = () => {
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSuccess = () => {
    if (!currentUser) return;
    setCurrentUser({ ...currentUser, isPremium: true });
    setIsPaymentModalOpen(false);
    alert("Welcome to Expat Net+! Your subscription is active.");
  };

  const handleCreateAd = (newAd: Post) => {
    // Insert sponsored post at 2nd position
    const newPosts = [...posts];
    newPosts.splice(1, 0, newAd);
    setPosts(newPosts);
    alert("Ad Campaign Created! Your post is now live.");
  };

  const handleConnectGoogleReviews = () => {
    if (!currentUser) return;
    // In a real app, this would involve an OAuth flow
    if (window.confirm("Connect your Google Account to import reviews?")) {
        setCurrentUser({ ...currentUser, reviews: MOCK_GOOGLE_REVIEWS });
    }
  };

  // If waiting for auth check (and no mock fallback yet), show loading or just return null
  if (!currentUser && !showAuthModal) {
     return <div className="h-screen flex items-center justify-center bg-slate-50 text-slate-400">Loading Expat Net...</div>;
  }

  // If still no user after checks, show Auth Modal (handled by the modal overlaying everything)
  // But we need to render the app structure behind it or a landing page. 
  // For now, we render structure but the Modal blocks interaction.

  const userForRender = currentUser || CURRENT_USER; // Safe fallback for TS if AuthModal is open

  const renderMainContent = () => {
    if (view === ViewState.QA) {
        return (
            <QASection 
                questions={questions}
                currentUser={userForRender}
                onAddQuestion={handleAddQuestion}
                onAddAnswer={handleAddAnswer}
                onUpvoteAnswer={handleUpvoteAnswer}
            />
        );
    }

    if (view === ViewState.MARKETPLACE) {
        return (
            <MarketplaceSection 
                items={marketItems}
                currentUser={userForRender}
                onAddItem={handleAddMarketItem}
            />
        );
    }

    if (view === ViewState.PROFILE) {
        return (
            <ProfileSection 
                user={userForRender}
                currentUser={userForRender}
                userPosts={posts.filter(p => p.author.id === userForRender.id)}
                onConnectGoogleReviews={handleConnectGoogleReviews}
                isOwnProfile={true}
            />
        );
    }

    if (view === ViewState.FEED) {
        return (
            <div className="space-y-6">
                {/* Create Post Widget */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
                    <div className="flex gap-3">
                        <img 
                            src={userForRender.avatar} 
                            className="w-10 h-10 rounded-full object-cover hidden sm:block" 
                            alt="Current User" 
                        />
                        <div className="flex-1">
                            <textarea
                                className="w-full bg-slate-50 border-none rounded-xl p-3 text-slate-700 placeholder-slate-400 focus:ring-2 focus:ring-teal-100 focus:bg-white transition-all resize-none outline-none"
                                rows={3}
                                placeholder={`What's happening in ${userForRender.location.split(',')[0]}?`}
                                value={newPostContent}
                                onChange={(e) => setNewPostContent(e.target.value)}
                            ></textarea>
                            <div className="flex justify-between items-center mt-3">
                                <div className="flex gap-2">
                                    <button className="p-2 text-teal-600 bg-teal-50 rounded-full hover:bg-teal-100 transition-colors">
                                        <CameraIcon className="w-5 h-5" />
                                    </button>
                                    <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
                                        <MapPinIcon className="w-5 h-5" />
                                    </button>
                                </div>
                                <button 
                                    onClick={handleCreatePost}
                                    disabled={!newPostContent.trim()}
                                    className="bg-teal-600 text-white px-6 py-2 rounded-full font-medium hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
                                >
                                    Post
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Posts List */}
                <div className="space-y-6">
                    {posts.map(post => (
                        <PostCard key={post.id} post={post} currentUser={userForRender} />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-center h-64 text-slate-400">
            This section ({view}) is under construction.
        </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-0">
      {/* Auth Modal - Forces login if no user and Supabase is configured */}
      <AuthModal isOpen={showAuthModal && !!supabase} onClose={() => {}} />

      <Navbar 
        currentView={view} 
        setView={setView} 
        currentUser={userForRender}
        onUpgrade={handleUpgrade}
      />

      <PaymentModal 
        isOpen={isPaymentModalOpen} 
        onClose={() => setIsPaymentModalOpen(false)}
        onSuccess={handlePaymentSuccess}
      />

      <AdCreator 
        isOpen={isAdCreatorOpen}
        currentUser={userForRender}
        onClose={() => setIsAdCreatorOpen(false)}
        onCreateAd={handleCreateAd}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Sidebar: Profile Summary */}
          <div className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 space-y-6">
                {/* User Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 text-center relative overflow-hidden">
                    <div className="h-20 w-full bg-gradient-to-r from-teal-400 to-blue-500 absolute top-0 left-0"></div>
                    <div className="relative z-10 mt-8">
                        <div className="relative inline-block">
                            <img 
                                src={userForRender.avatar} 
                                alt="Profile" 
                                className="w-20 h-20 rounded-full border-4 border-white mx-auto shadow-sm object-cover"
                            />
                            {userForRender.isPremium && (
                                <div className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-sm border border-slate-100">
                                    <CheckBadgeIcon className="w-5 h-5 text-blue-500" />
                                </div>
                            )}
                        </div>
                        <h2 className="mt-3 font-bold text-lg text-slate-900 flex items-center justify-center gap-1">
                            {userForRender.name}
                        </h2>
                        <p className="text-xs text-slate-500 mb-4">{userForRender.origin} → {userForRender.location}</p>
                        <p className="text-sm text-slate-600 leading-relaxed mb-4">{userForRender.bio}</p>
                        
                        <div className="flex justify-center gap-4 text-sm border-t border-slate-100 pt-4">
                            <div className="text-center">
                                <span className="block font-bold text-slate-900">125</span>
                                <span className="text-slate-400 text-xs">Posts</span>
                            </div>
                            <div className="text-center">
                                <span className="block font-bold text-slate-900">4.2k</span>
                                <span className="text-xs text-slate-500">Followers</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Premium Upsell Widget */}
                {!userForRender.isPremium ? (
                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-sm p-5 text-white text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                        <div className="relative z-10">
                            <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3 backdrop-blur-sm">
                                <StarIcon className="w-6 h-6 text-amber-300" />
                            </div>
                            <h3 className="font-bold text-lg mb-1">Expat Net+</h3>
                            <p className="text-slate-300 text-xs mb-4 leading-relaxed">
                                Unlock verified badges, unlimited AI guides, and ad-free browsing.
                            </p>
                            <button 
                                onClick={handleUpgrade}
                                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold py-2 rounded-xl text-sm transition-colors shadow-lg shadow-amber-500/20"
                            >
                                Upgrade Now
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
                        <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                            <StarIcon className="w-5 h-5 text-amber-500" />
                            Member Benefits
                        </h3>
                        <p className="text-sm text-slate-600 mb-4">You are an Expat Net+ member. Enjoy your benefits!</p>
                        <button onClick={() => setIsAdCreatorOpen(true)} className="w-full text-teal-600 border border-teal-200 bg-teal-50 font-bold py-2 rounded-xl text-sm hover:bg-teal-100 transition-colors flex items-center justify-center gap-2">
                            <MegaphoneIcon className="w-4 h-4" /> Create Ad
                        </button>
                    </div>
                )}

                {/* Location Info Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
                    <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                        <MapPinIcon className="w-5 h-5 text-teal-500" />
                        Local Intel: {userForRender.location.split(',')[0]}
                    </h3>
                    {loadingTips ? (
                        <div className="space-y-2 animate-pulse">
                            <div className="h-3 bg-slate-200 rounded w-3/4"></div>
                            <div className="h-3 bg-slate-200 rounded w-full"></div>
                            <div className="h-3 bg-slate-200 rounded w-5/6"></div>
                        </div>
                    ) : (
                        <div className="text-sm text-slate-600 prose prose-sm marker:text-teal-500">
                            <div dangerouslySetInnerHTML={{ __html: localTips.replace(/\n/g, '<br/>').replace(/- /g, '• ') }} />
                        </div>
                    )}
                </div>
            </div>
          </div>

          {/* Center: Content (Feed or QA) */}
          <div className="lg:col-span-6 space-y-6">
            {renderMainContent()}
          </div>

          {/* Right Sidebar: AI Assistant & Suggestions */}
          <div className="lg:col-span-3">
             <div className="sticky top-24 space-y-6">
                <ExpatGuide />
                
                {/* Suggested Connections */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 hidden lg:block">
                    <h3 className="font-bold text-slate-800 mb-4">Connect Nearby</h3>
                    <div className="space-y-4">
                        {[1, 2].map((i) => (
                            <div key={i} className="flex items-center gap-3">
                                <img src={`https://picsum.photos/100/100?random=${i+20}`} className="w-10 h-10 rounded-full object-cover" alt="User" />
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-sm font-semibold text-slate-900 truncate">Sarah J.</h4>
                                    <p className="text-xs text-slate-500 truncate">From Canada • 1km away</p>
                                </div>
                                <button className="p-1.5 text-teal-600 bg-teal-50 rounded-full hover:bg-teal-100">
                                    <UserIcon className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
