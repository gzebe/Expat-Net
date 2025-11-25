import React, { useState } from 'react';
import { Question, User, Answer } from '../types';
import { ChevronUpIcon, ChatBubbleIcon, UserIcon, MapPinIcon, ArrowLeftIcon, SendIcon } from './Icons';

interface QASectionProps {
  questions: Question[];
  currentUser: User;
  onAddQuestion: (title: string, content: string) => void;
  onAddAnswer: (questionId: string, content: string) => void;
  onUpvoteAnswer: (questionId: string, answerId: string) => void;
}

const QASection: React.FC<QASectionProps> = ({ 
  questions, 
  currentUser, 
  onAddQuestion, 
  onAddAnswer,
  onUpvoteAnswer
}) => {
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(null);
  const [isAsking, setIsAsking] = useState(false);
  const [newQTitle, setNewQTitle] = useState('');
  const [newQContent, setNewQContent] = useState('');
  const [newAnswerContent, setNewAnswerContent] = useState('');

  const activeQuestion = questions.find(q => q.id === activeQuestionId);

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newQTitle.trim() && newQContent.trim()) {
      onAddQuestion(newQTitle, newQContent);
      setNewQTitle('');
      setNewQContent('');
      setIsAsking(false);
    }
  };

  const handleAnswerSubmit = () => {
    if (activeQuestionId && newAnswerContent.trim()) {
      onAddAnswer(activeQuestionId, newAnswerContent);
      setNewAnswerContent('');
    }
  };

  if (activeQuestion) {
    // Detail View
    return (
      <div className="space-y-6">
        <button 
          onClick={() => setActiveQuestionId(null)}
          className="flex items-center gap-2 text-slate-500 hover:text-teal-600 font-medium transition-colors"
        >
          <ArrowLeftIcon className="w-5 h-5" /> Back to Questions
        </button>

        {/* Question Detail */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-start gap-4">
             {/* Vote placeholder for future question voting */}
             <div className="flex flex-col items-center gap-1 text-slate-400">
                <ChevronUpIcon className="w-8 h-8 cursor-pointer hover:text-teal-500" />
                <span className="font-bold text-lg text-slate-700">{activeQuestion.views}</span>
                <span className="text-xs">views</span>
             </div>

             <div className="flex-1">
                <h1 className="text-2xl font-bold text-slate-900 mb-2">{activeQuestion.title}</h1>
                <div className="flex items-center gap-3 mb-4 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                         <img src={activeQuestion.author.avatar} className="w-5 h-5 rounded-full" alt="" />
                         <span className="text-teal-600 font-medium">{activeQuestion.author.name}</span>
                    </div>
                    <span>•</span>
                    <span>{activeQuestion.timestamp}</span>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                         <MapPinIcon className="w-4 h-4" />
                         {activeQuestion.location}
                    </div>
                </div>
                <p className="text-slate-700 leading-relaxed mb-4 whitespace-pre-wrap">{activeQuestion.content}</p>
                
                <div className="flex gap-2">
                    {activeQuestion.tags.map(tag => (
                        <span key={tag} className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">#{tag}</span>
                    ))}
                </div>
             </div>
          </div>
        </div>

        {/* Answers Section */}
        <div className="space-y-4">
            <h3 className="font-bold text-lg text-slate-800 px-1">{activeQuestion.answers.length} Answers</h3>
            
            {activeQuestion.answers.map(answer => (
                <div key={answer.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex gap-4">
                    <div className="flex flex-col items-center gap-1 pt-1">
                         <button 
                            onClick={() => onUpvoteAnswer(activeQuestion.id, answer.id)}
                            className={`p-1 rounded transition-colors ${answer.isUpvotedByCurrentUser ? 'bg-teal-100 text-teal-600' : 'text-slate-400 hover:text-teal-500 hover:bg-slate-50'}`}
                         >
                             <ChevronUpIcon className="w-6 h-6" />
                         </button>
                         <span className={`font-bold ${answer.isUpvotedByCurrentUser ? 'text-teal-600' : 'text-slate-600'}`}>
                             {answer.upvotes}
                         </span>
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                             <div className="flex items-center gap-2">
                                 <img src={answer.author.avatar} className="w-6 h-6 rounded-full" alt="" />
                                 <span className="font-semibold text-sm text-slate-900">{answer.author.name}</span>
                                 <span className="text-slate-400 text-xs">• {answer.timestamp}</span>
                             </div>
                        </div>
                        <p className="text-slate-700 text-sm leading-relaxed">{answer.content}</p>
                    </div>
                </div>
            ))}

            {/* Add Answer Input */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mt-6 flex gap-3">
                <img src={currentUser.avatar} className="w-8 h-8 rounded-full" alt="" />
                <div className="flex-1">
                    <textarea 
                        value={newAnswerContent}
                        onChange={(e) => setNewAnswerContent(e.target.value)}
                        placeholder="Add a helpful answer..."
                        className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-teal-100 focus:border-teal-400 outline-none resize-none h-24 mb-2"
                    />
                    <div className="flex justify-end">
                        <button 
                            onClick={handleAnswerSubmit}
                            disabled={!newAnswerContent.trim()}
                            className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-700 disabled:opacity-50 transition-colors flex items-center gap-2"
                        >
                            <SendIcon className="w-4 h-4" /> Post Answer
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    );
  }

  // List View
  return (
    <div className="space-y-6">
        {/* Header & Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
             <div>
                 <h2 className="text-2xl font-bold text-slate-900">Expat Q&A</h2>
                 <p className="text-slate-500">Get advice from locals and expats who've been there.</p>
             </div>
             <button 
                onClick={() => setIsAsking(!isAsking)}
                className="bg-teal-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-teal-700 transition-all shadow-sm hover:shadow-md flex items-center gap-2"
             >
                 <ChatBubbleIcon className="w-5 h-5" />
                 {isAsking ? 'Cancel' : 'Ask Question'}
             </button>
        </div>

        {/* Ask Question Form */}
        {isAsking && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 animate-in fade-in slide-in-from-top-4 duration-300">
                <h3 className="font-bold text-lg mb-4">Ask the community</h3>
                <form onSubmit={handleAskSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Question Title</label>
                        <input 
                            type="text" 
                            value={newQTitle}
                            onChange={(e) => setNewQTitle(e.target.value)}
                            placeholder="e.g., Best international schools in Barcelona?"
                            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-100 focus:border-teal-400 outline-none transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Details</label>
                        <textarea 
                            value={newQContent}
                            onChange={(e) => setNewQContent(e.target.value)}
                            placeholder="Provide more context about your situation..."
                            rows={4}
                            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-100 focus:border-teal-400 outline-none transition-all resize-none"
                        />
                    </div>
                    <div className="flex justify-end">
                        <button type="submit" className="bg-teal-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-700 transition-colors">
                            Post Question
                        </button>
                    </div>
                </form>
            </div>
        )}

        {/* Questions List */}
        <div className="space-y-4">
            {questions.map(question => (
                <div 
                    key={question.id} 
                    onClick={() => setActiveQuestionId(question.id)}
                    className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md hover:border-teal-200 transition-all cursor-pointer group"
                >
                    <div className="flex gap-4">
                        {/* Stats Column */}
                        <div className="flex flex-col gap-2 min-w-[60px] text-right text-sm">
                            <div className="text-slate-500">
                                <span className="font-bold text-slate-900">{question.answers.length}</span> answers
                            </div>
                            <div className="text-slate-400">
                                {question.views} views
                            </div>
                        </div>

                        {/* Content Column */}
                        <div className="flex-1">
                            <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-teal-600 transition-colors">{question.title}</h3>
                            <p className="text-slate-600 text-sm line-clamp-2 mb-3">{question.content}</p>
                            
                            <div className="flex items-center justify-between">
                                <div className="flex gap-2">
                                    {question.tags.map(tag => (
                                        <span key={tag} className="px-2 py-0.5 bg-slate-100 text-slate-500 text-xs rounded-md font-medium">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex items-center gap-2 text-xs text-slate-400">
                                    <img src={question.author.avatar} className="w-5 h-5 rounded-full" alt="" />
                                    <span>{question.author.name}</span>
                                    <span>•</span>
                                    <span>{question.timestamp}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
};

export default QASection;