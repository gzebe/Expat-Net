
import React, { useState } from 'react';
import { User, Post } from '../types';
import PostCard from './PostCard';
import { MapPinIcon, CheckBadgeIcon, GoogleIcon, StarIcon } from './Icons';

interface ProfileSectionProps {
  user: User;
  userPosts: Post[];
  currentUser: User;
  onConnectGoogleReviews: () => void;
  isOwnProfile: boolean;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({ 
  user, 
  userPosts, 
  currentUser,
  onConnectGoogleReviews, 
  isOwnProfile 
}) => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'reviews'>('timeline');

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Header Profile Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Cover Photo */}
        <div className="h-32 sm:h-48 bg-gradient-to-r from-teal-500 to-blue-600 relative"></div>
        
        <div className="px-6 pb-6 relative">
           <div className="flex flex-col sm:flex-row items-start sm:items-end -mt-12 mb-4 gap-4">
              <div className="relative">
                 <img 
                    src={user.avatar} 
                    alt={user.name} 
                    className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white object-cover shadow-md"
                 />
                 {user.isPremium && (
                    <div className="absolute bottom-1 right-1 bg-white rounded-full p-1 shadow-sm border border-slate-100">
                        <CheckBadgeIcon className="w-6 h-6 text-blue-500" />
                    </div>
                 )}
              </div>
              
              <div className="flex-1 pt-2 sm:pb-2">
                 <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    {user.name}
                 </h1>
                 <div className="text-slate-500 text-sm flex items-center gap-2 mb-2">
                    <span>{user.origin}</span>
                    <span>→</span>
                    <div className="flex items-center gap-0.5 text-teal-600">
                        <MapPinIcon className="w-4 h-4" /> {user.location}
                    </div>
                 </div>
                 <p className="text-slate-700 max-w-xl">{user.bio}</p>
              </div>

              <div className="flex gap-3 mt-4 sm:mt-0 w-full sm:w-auto">
                  {isOwnProfile ? (
                      <button className="flex-1 sm:flex-none px-4 py-2 bg-slate-100 text-slate-700 font-bold rounded-lg hover:bg-slate-200 transition-colors text-sm">
                          Edit Profile
                      </button>
                  ) : (
                      <button className="flex-1 sm:flex-none px-6 py-2 bg-teal-600 text-white font-bold rounded-lg hover:bg-teal-700 transition-colors shadow-sm shadow-teal-600/20">
                          Connect
                      </button>
                  )}
              </div>
           </div>

           {/* Stats Bar */}
           <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-4">
               <div className="flex gap-8">
                   <div className="text-center sm:text-left">
                       <span className="block font-bold text-slate-900">{userPosts.length}</span>
                       <span className="text-xs text-slate-500">Posts</span>
                   </div>
                   <div className="text-center sm:text-left">
                       <span className="block font-bold text-slate-900">4.2k</span>
                       <span className="text-xs text-slate-500">Followers</span>
                   </div>
                   <div className="text-center sm:text-left">
                       <span className="block font-bold text-slate-900">542</span>
                       <span className="text-xs text-slate-500">Following</span>
                   </div>
               </div>
           </div>
        </div>

        {/* Tabs */}
        <div className="flex border-t border-slate-200">
            <button 
                onClick={() => setActiveTab('timeline')}
                className={`flex-1 py-3 text-sm font-bold text-center transition-colors relative ${activeTab === 'timeline' ? 'text-teal-600' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
            >
                Timeline
                {activeTab === 'timeline' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600"></div>}
            </button>
            <button 
                onClick={() => setActiveTab('reviews')}
                className={`flex-1 py-3 text-sm font-bold text-center transition-colors relative ${activeTab === 'reviews' ? 'text-teal-600' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
            >
                Reviews & Trust
                {activeTab === 'reviews' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600"></div>}
            </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'timeline' ? (
          <div className="space-y-6">
              {userPosts.length > 0 ? (
                  userPosts.map(post => (
                      <PostCard key={post.id} post={post} currentUser={currentUser} />
                  ))
              ) : (
                  <div className="text-center py-12 text-slate-400 bg-white rounded-2xl border border-slate-200">
                      No posts yet.
                  </div>
              )}
          </div>
      ) : (
          <div className="space-y-6">
              {/* Connect Google Reviews Widget */}
              {isOwnProfile && (!user.reviews || user.reviews.length === 0) && (
                  <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center">
                      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                          <GoogleIcon className="w-8 h-8" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Boost your reputation</h3>
                      <p className="text-slate-600 mb-6 max-w-md mx-auto">
                          Import your existing reviews from Google to show the community you're trustworthy. Great for sellers and service providers.
                      </p>
                      <button 
                          onClick={onConnectGoogleReviews}
                          className="inline-flex items-center gap-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold py-2.5 px-6 rounded-full transition-colors shadow-sm"
                      >
                          <GoogleIcon className="w-5 h-5" />
                          Connect Google Reviews
                      </button>
                  </div>
              )}

              {/* Reviews List */}
              {user.reviews && user.reviews.length > 0 ? (
                  <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
                      <div className="p-4 flex items-center gap-2 bg-slate-50/50 rounded-t-2xl">
                          <GoogleIcon className="w-5 h-5" />
                          <span className="font-bold text-slate-700 text-sm">Verified Google Reviews</span>
                          <span className="ml-auto text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">
                              Verified
                          </span>
                      </div>
                      {user.reviews.map(review => (
                          <div key={review.id} className="p-6">
                              <div className="flex items-start justify-between mb-2">
                                  <div>
                                      <h4 className="font-bold text-slate-900">{review.authorName}</h4>
                                      <div className="flex items-center gap-1 text-amber-400">
                                          {[...Array(5)].map((_, i) => (
                                              <StarIcon key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-slate-200'}`} />
                                          ))}
                                      </div>
                                  </div>
                                  <span className="text-xs text-slate-400">{review.date}</span>
                              </div>
                              <p className="text-slate-700 text-sm leading-relaxed">
                                  "{review.content}"
                              </p>
                          </div>
                      ))}
                  </div>
              ) : (
                  !isOwnProfile && (
                      <div className="text-center py-12 text-slate-400 bg-white rounded-2xl border border-slate-200">
                          This user hasn't connected any external reviews yet.
                      </div>
                  )
              )}
          </div>
      )}
    </div>
  );
};

export default ProfileSection;
