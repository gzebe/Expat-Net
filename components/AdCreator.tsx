
import React, { useState } from 'react';
import { Post } from '../types';
import { CreditCardIcon, LockIcon } from './Icons';

interface AdCreatorProps {
  isOpen: boolean;
  currentUser: any;
  onClose: () => void;
  onCreateAd: (post: Post) => void;
}

const AdCreator: React.FC<AdCreatorProps> = ({ isOpen, currentUser, onClose, onCreateAd }) => {
  const [content, setContent] = useState('');
  const [ctaText, setCtaText] = useState('Learn More');
  const [ctaLink, setCtaLink] = useState('');
  const [budget, setBudget] = useState('50');
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    setTimeout(() => {
      const newAd: Post = {
        id: `ad-${Date.now()}`,
        author: currentUser,
        content,
        likes: 0,
        comments: [],
        timestamp: 'Sponsored',
        tags: ['Sponsored'],
        isSponsored: true,
        sponsoredLabel: 'Promoted',
        ctaText,
        ctaLink: ctaLink || '#'
      };
      
      onCreateAd(newAd);
      setIsProcessing(false);
      onClose();
      setStep(1); // Reset
      setContent('');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
           <h3 className="font-bold text-lg text-slate-900">Create Sponsored Post</h3>
           <button onClick={onClose} className="text-slate-400 hover:text-slate-600">✕</button>
        </div>

        <div className="p-6 overflow-y-auto">
          {step === 1 ? (
             <div className="space-y-4">
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Ad Text</label>
                    <textarea 
                        value={content}
                        onChange={e => setContent(e.target.value)}
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none resize-none" 
                        rows={3}
                        placeholder="Describe your product or service..."
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Button Label</label>
                        <select 
                            value={ctaText}
                            onChange={e => setCtaText(e.target.value)}
                            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                        >
                            <option>Learn More</option>
                            <option>Sign Up</option>
                            <option>Buy Now</option>
                            <option>Get Offer</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1">Target URL</label>
                        <input 
                            type="text" 
                            value={ctaLink}
                            onChange={e => setCtaLink(e.target.value)}
                            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                            placeholder="https://..."
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Budget ($)</label>
                    <input 
                        type="number" 
                        value={budget}
                        onChange={e => setBudget(e.target.value)}
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                        min="10"
                    />
                    <p className="text-xs text-slate-500 mt-1">Estimated reach: {parseInt(budget || '0') * 45} people</p>
                </div>

                <button 
                    onClick={() => setStep(2)}
                    disabled={!content || !budget}
                    className="w-full bg-teal-600 text-white font-bold py-3 rounded-xl hover:bg-teal-700 transition-colors mt-2 disabled:opacity-50"
                >
                    Proceed to Payment
                </button>
             </div>
          ) : (
             <form onSubmit={handlePayment} className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-xl mb-2">
                    <p className="text-sm text-slate-600">Order Summary</p>
                    <div className="flex justify-between items-end">
                        <span className="font-bold text-slate-900 text-lg">Ad Campaign</span>
                        <span className="font-bold text-slate-900 text-xl">${budget}.00</span>
                    </div>
                </div>

                {/* Mock Credit Card Form (Simplified for brevity since it's similar to Subscriptions) */}
                <div>
                   <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Card Details</label>
                   <div className="relative">
                     <input type="text" className="w-full p-3 pl-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none" placeholder="Card number" required />
                     <CreditCardIcon className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
                   </div>
                </div>
                
                <div className="flex items-center gap-2 text-xs text-slate-500">
                     <LockIcon className="w-3 h-3" />
                     <span>Secure Checkout</span>
                </div>

                <div className="flex gap-3 pt-2">
                    <button 
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex-1 bg-white border border-slate-300 text-slate-700 font-bold py-3 rounded-xl hover:bg-slate-50 transition-colors"
                    >
                        Back
                    </button>
                    <button 
                        type="submit"
                        disabled={isProcessing}
                        className="flex-[2] bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-70"
                    >
                        {isProcessing ? 'Authorizing...' : `Pay $${budget}`}
                    </button>
                </div>
             </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdCreator;
