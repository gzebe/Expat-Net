
import React, { useState } from 'react';
import { SubscriptionPlan } from '../types';
import { CheckBadgeIcon, CreditCardIcon, LockIcon } from './Icons';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  plan?: SubscriptionPlan;
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: 4.99,
    interval: 'month',
    features: ['Verified Badge', 'Unlimited AI Guides', 'Ad-free Experience', 'Premium Support']
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: 49.99,
    interval: 'year',
    features: ['All Monthly Features', '2 Months Free', 'Priority Search Listing', 'Exclusive Webinars']
  }
];

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>('yearly');
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'plan' | 'checkout'>('plan');

  if (!isOpen) return null;

  const selectedPlan = SUBSCRIPTION_PLANS.find(p => p.id === selectedPlanId) || SUBSCRIPTION_PLANS[0];

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call to Stripe
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess();
      setStep('plan'); // Reset for next time
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 text-center">
           <h2 className="text-2xl font-bold mb-1">Upgrade to Expat Net+</h2>
           <p className="text-slate-400 text-sm">Unlock the full potential of your life abroad.</p>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {step === 'plan' ? (
            <div className="space-y-4">
              {SUBSCRIPTION_PLANS.map(plan => (
                <div 
                  key={plan.id}
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`border-2 rounded-xl p-4 cursor-pointer transition-all relative ${selectedPlanId === plan.id ? 'border-teal-500 bg-teal-50' : 'border-slate-200 hover:border-teal-200'}`}
                >
                  {plan.id === 'yearly' && (
                    <div className="absolute -top-3 right-4 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      BEST VALUE
                    </div>
                  )}
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-lg">{plan.name}</h3>
                    <div>
                      <span className="text-2xl font-bold text-slate-900">${plan.price}</span>
                      <span className="text-slate-500 text-sm">/{plan.interval}</span>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {plan.features.slice(0, 2).map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckBadgeIcon className="w-4 h-4 text-teal-500" /> {f}
                      </li>
                    ))}
                    <li className="text-xs text-slate-400 italic">+ more...</li>
                  </ul>
                </div>
              ))}

              <button 
                onClick={() => setStep('checkout')}
                className="w-full bg-teal-600 text-white font-bold py-3 rounded-xl hover:bg-teal-700 transition-colors mt-4"
              >
                Continue to Checkout
              </button>
              <button onClick={onClose} className="w-full text-slate-500 font-medium py-2 hover:text-slate-700 text-sm">
                Maybe Later
              </button>
            </div>
          ) : (
            <form onSubmit={handlePayment} className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-xl mb-4 border border-slate-200">
                <div className="flex justify-between items-center mb-2">
                   <span className="font-medium text-slate-700">{selectedPlan.name} Plan</span>
                   <button type="button" onClick={() => setStep('plan')} className="text-xs text-teal-600 font-bold hover:underline">Change</button>
                </div>
                <div className="text-2xl font-bold text-slate-900">${selectedPlan.price}<span className="text-sm font-normal text-slate-500">/{selectedPlan.interval}</span></div>
              </div>

              <div className="space-y-3">
                <div>
                   <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Card Number</label>
                   <div className="relative">
                     <input type="text" className="w-full p-3 pl-10 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none" placeholder="0000 0000 0000 0000" required />
                     <CreditCardIcon className="w-5 h-5 text-slate-400 absolute left-3 top-3.5" />
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Expiry</label>
                      <input type="text" className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none" placeholder="MM/YY" required />
                   </div>
                   <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">CVC</label>
                      <input type="text" className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none" placeholder="123" required />
                   </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 py-2">
                 <LockIcon className="w-3 h-3" />
                 <span>Payments are secure and encrypted.</span>
              </div>

              <button 
                type="submit"
                disabled={isProcessing}
                className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-colors disabled:opacity-70 flex justify-center items-center gap-2"
              >
                {isProcessing ? (
                  <>Processing...</>
                ) : (
                  <>Pay ${selectedPlan.price}</>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
