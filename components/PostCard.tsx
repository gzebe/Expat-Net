
import React, { useState } from 'react';
import { Post, User } from '../types';
import { HeartIcon, MapPinIcon, TranslateIcon, ChatBubbleIcon, CheckBadgeIcon } from './Icons';
import { translatePost } from '../services/geminiService';

interface PostCardProps {
  post: Post;
  currentUser: User;
}

const PostCard: React.FC<PostCardProps> = ({ post, currentUser }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [translatedContent, setTranslatedContent] = useState<string | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      setLikeCount(prev => prev - 1);
    } else {
      setLikeCount(prev => prev + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleTranslate = async () => {
    if (translatedContent) {
      setTranslatedContent(null); // Toggle off
      return;
    }
    
    setIsTranslating(true);
    const translation = await translatePost(post.content);
    setTranslatedContent(translation);
    setIsTranslating(false);
  };

  const isSponsored = post.isSponsored;

  return (
    <div className={`bg-white rounded-2xl shadow-sm border ${isSponsored ? 'border-amber-200' : 'border-slate-200'} overflow-hidden hover:shadow-md transition-shadow duration-300 relative`}>
      
      {/* Sponsored Label */}
      {isSponsored && (
          <div className="absolute top-0 right-0 bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-1 rounded-bl-lg z-10">
              {post.sponsoredLabel || 'Sponsored'}
          </div>
      )}

      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100" />
          <div>
            <div className="flex items-center gap-1">
                <h4 className="font-semibold text-slate-900 text-sm">{post.author.name}</h4>
                {post.author.isPremium && <CheckBadgeIcon className="w-4 h-4 text-blue-500" />}
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <span>{post.author.origin}</span>
              {post.author.location !== 'Worldwide' && (
                <>
                  <span>→</span>
                  <span className="text-teal-600 flex items-center gap-0.5">
                    <MapPinIcon className="w-3 h-3" /> {post.author.location}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
        <span className="text-xs text-slate-400">{post.timestamp}</span>
      </div>

      {/* Content */}
      <div className="px-4 pb-2">
        <p className="text-slate-800 leading-relaxed text-sm mb-2">
          {translatedContent || post.content}
        </p>
        {isTranslating && <p className="text-xs text-teal-500 animate-pulse mb-2">Translating...</p>}
        
        {translatedContent && (
            <div className="mb-2 px-2 py-1 bg-teal-50 border border-teal-100 rounded text-xs text-teal-800 flex items-center justify-between">
                <span>Translated by Gemini</span>
                <button onClick={() => setTranslatedContent(null)} className="underline hover:text-teal-900">Show Original</button>
            </div>
        )}

        {post.image && (
          <div className="mt-2 rounded-xl overflow-hidden">
            <img src={post.image} alt="Post content" className="w-full h-auto object-cover max-h-[400px]" />
          </div>
        )}
        
        <div className="flex flex-wrap gap-2 mt-3">
          {post.tags.map(tag => (
            <span key={tag} className="px-2.5 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-full font-medium">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className={`p-3 border-t ${isSponsored ? 'border-amber-100 bg-amber-50/30' : 'border-slate-100'} flex items-center justify-between`}>
        
        {/* If sponsored with CTA, show button */}
        {isSponsored && post.ctaText ? (
            <div className="w-full flex items-center justify-between">
                <div className="flex items-center gap-4 opacity-50">
                    <div className="flex items-center gap-1.5 text-sm text-slate-500">
                        <HeartIcon className="w-5 h-5" filled={true} />
                        <span>{likeCount}</span>
                    </div>
                </div>
                <a href={post.ctaLink || '#'} className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-1.5 rounded-full text-sm font-bold transition-colors">
                    {post.ctaText}
                </a>
            </div>
        ) : (
            <>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={handleLike}
                    className={`flex items-center gap-1.5 text-sm transition-colors ${isLiked ? 'text-pink-500' : 'text-slate-500 hover:text-pink-500'}`}
                  >
                    <HeartIcon className="w-5 h-5" filled={isLiked} />
                    <span>{likeCount}</span>
                  </button>
                  
                  <button className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-teal-600 transition-colors">
                    <ChatBubbleIcon className="w-5 h-5" />
                    <span>{post.comments.length}</span>
                  </button>
                </div>

                <button 
                  onClick={handleTranslate}
                  className={`flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${translatedContent ? 'bg-teal-100 text-teal-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  <TranslateIcon className="w-4 h-4" />
                  {translatedContent ? 'Translated' : 'Translate'}
                </button>
            </>
        )}
      </div>
    </div>
  );
};

export default PostCard;
