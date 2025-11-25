
import React, { useState } from 'react';
import { MarketplaceItem, User } from '../types';
import { CameraIcon, FilterIcon, MapPinIcon, TagIcon, ArrowLeftIcon, ShoppingBagIcon } from './Icons';

interface MarketplaceSectionProps {
  items: MarketplaceItem[];
  currentUser: User;
  onAddItem: (item: Omit<MarketplaceItem, 'id' | 'seller' | 'timestamp' | 'distanceKm'>) => void;
}

const MarketplaceSection: React.FC<MarketplaceSectionProps> = ({ items, currentUser, onAddItem }) => {
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const [isListing, setIsListing] = useState(false);
  
  // Form state
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Furniture');
  const [condition, setCondition] = useState('Good');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState(currentUser.location.split(',')[0]);

  const activeItem = items.find(i => i.id === activeItemId);

  const handleListSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && price) {
      onAddItem({
        title,
        price: parseFloat(price),
        currency: '€', // Defaulting for demo
        description,
        category,
        condition: condition as any,
        location,
        image: `https://picsum.photos/400/300?random=${Date.now()}` // Mock image
      });
      // Reset
      setTitle('');
      setPrice('');
      setDescription('');
      setIsListing(false);
    }
  };

  if (activeItem) {
    // Detail View
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <button 
              onClick={() => setActiveItemId(null)}
              className="flex items-center gap-2 text-slate-500 hover:text-teal-600 font-medium transition-colors"
            >
              <ArrowLeftIcon className="w-5 h-5" /> Back to Market
            </button>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="h-64 sm:h-80 bg-slate-100 w-full relative">
                    <img src={activeItem.image} className="w-full h-full object-cover" alt={activeItem.title} />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full font-bold text-slate-900 shadow-sm">
                        {activeItem.currency}{activeItem.price}
                    </div>
                </div>
                
                <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900 mb-1">{activeItem.title}</h1>
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                <span>{activeItem.category}</span>
                                <span>•</span>
                                <span>{activeItem.condition}</span>
                                <span>•</span>
                                <span>{activeItem.timestamp}</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 py-4 border-t border-b border-slate-100 mb-4">
                        <div className="flex items-center gap-2">
                             <img src={activeItem.seller.avatar} className="w-10 h-10 rounded-full border border-slate-100" alt="" />
                             <div>
                                 <p className="text-sm font-bold text-slate-900">{activeItem.seller.name}</p>
                                 <p className="text-xs text-slate-500">Seller</p>
                             </div>
                        </div>
                        <div className="h-8 w-px bg-slate-100"></div>
                        <div className="flex items-center gap-2">
                             <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
                                 <MapPinIcon className="w-5 h-5" />
                             </div>
                             <div>
                                 <p className="text-sm font-bold text-slate-900">{activeItem.distanceKm} km away</p>
                                 <p className="text-xs text-slate-500">{activeItem.location}</p>
                             </div>
                        </div>
                    </div>

                    <p className="text-slate-700 leading-relaxed mb-6">
                        {activeItem.description}
                    </p>

                    <button className="w-full bg-teal-600 text-white font-bold py-3 rounded-xl hover:bg-teal-700 transition-colors shadow-lg shadow-teal-600/20">
                        Contact Seller
                    </button>
                </div>
            </div>
        </div>
    );
  }

  return (
    <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
             <div>
                 <h2 className="text-2xl font-bold text-slate-900">Marketplace</h2>
                 <p className="text-slate-500">Buy and sell items within the expat community.</p>
             </div>
             <button 
                onClick={() => setIsListing(!isListing)}
                className="bg-teal-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-teal-700 transition-all shadow-sm hover:shadow-md flex items-center gap-2"
             >
                 <ShoppingBagIcon className="w-5 h-5" />
                 {isListing ? 'Cancel Listing' : 'Sell Item'}
             </button>
        </div>

        {/* Listing Form */}
        {isListing && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 animate-in fade-in slide-in-from-top-4 duration-300">
                <h3 className="font-bold text-lg mb-4">List an Item for Sale</h3>
                <form onSubmit={handleListSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                            <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-100 focus:border-teal-400 outline-none" placeholder="e.g. Bicycle" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Price (€)</label>
                            <input type="number" value={price} onChange={e => setPrice(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-100 focus:border-teal-400 outline-none" placeholder="0.00" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                            <select value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-100 focus:border-teal-400 outline-none">
                                <option>Furniture</option>
                                <option>Electronics</option>
                                <option>Clothing</option>
                                <option>Sports</option>
                                <option>Vehicles</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Condition</label>
                            <select value={condition} onChange={e => setCondition(e.target.value)} className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-100 focus:border-teal-400 outline-none">
                                <option>New</option>
                                <option>Like New</option>
                                <option>Good</option>
                                <option>Fair</option>
                            </select>
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                        <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-100 focus:border-teal-400 outline-none resize-none" placeholder="Describe your item..."></textarea>
                    </div>

                    {/* Mock Image Upload */}
                    <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center text-slate-400 hover:bg-slate-50 cursor-pointer transition-colors">
                        <CameraIcon className="w-8 h-8 mx-auto mb-2" />
                        <span className="text-sm">Click to add photos (Mock)</span>
                    </div>

                    <div className="flex justify-end pt-2">
                        <button type="submit" className="bg-teal-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-700 transition-colors">
                            Post Listing
                        </button>
                    </div>
                </form>
            </div>
        )}

        {/* Filters (Mock) */}
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-700 hover:border-teal-500 hover:text-teal-600 transition-colors">
                <FilterIcon className="w-4 h-4" /> Filter
            </button>
            {['Furniture', 'Electronics', 'Vehicles', 'Free'].map(cat => (
                <button key={cat} className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors whitespace-nowrap">
                    {cat}
                </button>
            ))}
        </div>

        {/* Item Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {items.map(item => (
                <div 
                    key={item.id} 
                    onClick={() => setActiveItemId(item.id)}
                    className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all cursor-pointer group"
                >
                    <div className="aspect-[4/3] w-full relative overflow-hidden bg-slate-100">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg flex items-center gap-1">
                             <MapPinIcon className="w-3 h-3" /> {item.distanceKm} km
                        </div>
                    </div>
                    <div className="p-4">
                        <div className="flex justify-between items-start mb-1">
                            <h3 className="font-bold text-slate-900 truncate pr-2">{item.title}</h3>
                            <span className="font-bold text-teal-600 whitespace-nowrap">{item.currency}{item.price}</span>
                        </div>
                        <p className="text-xs text-slate-500 mb-3 line-clamp-1">{item.location}</p>
                        
                        <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                             <div className="flex items-center gap-1.5">
                                 <TagIcon className="w-3.5 h-3.5 text-slate-400" />
                                 <span className="text-xs text-slate-600">{item.condition}</span>
                             </div>
                             <span className="text-[10px] text-slate-400">{item.timestamp}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
};

export default MarketplaceSection;