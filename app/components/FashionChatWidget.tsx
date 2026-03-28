'use client';

import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function FashionChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [response, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        setLoading(true);
        setResponse(''); // Clear previous response or handle conversation history later

        try {
            const res = await fetch('/api/admin/aichat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message }),
            });

            if (!res.ok) {
                throw new Error('Failed to get response');
            }

            const data = await res.json();
            setResponse(data.response);
        } catch (error) {
            console.error('Chat error:', error);
            setResponse('Sorry, I couldn\'t process your request. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="bg-white rounded-2xl shadow-2xl w-[calc(100vw-3rem)] sm:w-[380px] max-h-[600px] flex flex-col overflow-hidden mb-4 border border-gray-100 pointer-events-auto"
                    >
                        {/* Header */}
                        <div className="bg-gray-900 p-4 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                    <span className="text-lg">✨</span>
                                </div>
                                <div>
                                    <h3 className="text-white font-medium text-sm">Kanhangad Stylist</h3>
                                    <p className="text-gray-400 text-xs">AI Fashion Assistant</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                            </button>
                        </div>

                        {/* Chat Area */}
                        <div className="flex-1 p-4 overflow-y-auto max-h-[350px] min-h-[300px] bg-gray-50">
                            {!response && !loading && (
                                <div className="text-center mt-8 space-y-4">
                                    <div className="w-12 h-12 bg-white rounded-full shadow-sm mx-auto flex items-center justify-center text-2xl">
                                        👕
                                    </div>
                                    <p className="text-gray-600 text-sm px-6">
                                        Hi! I can help you find outfits from local Kanhangad stores. What&apos;s the occasion?
                                    </p>
                                    <div className="grid gap-2 px-2">
                                        <button onClick={() => setMessage("What should I wear to a wedding?")} className="text-xs bg-white border border-gray-200 text-gray-700 py-2 px-3 rounded-full hover:bg-gray-100 transition-colors text-left truncate">
                                            👔 Wedding outfit ideas?
                                        </button>
                                        <button onClick={() => setMessage("I need something for a college party")} className="text-xs bg-white border border-gray-200 text-gray-700 py-2 px-3 rounded-full hover:bg-gray-100 transition-colors text-left truncate">
                                            🎉 College party wear?
                                        </button>
                                    </div>
                                </div>
                            )}

                            {response && (
                                <div className="space-y-4">
                                    <div className="flex justify-end">
                                        <div className="bg-gray-900 text-white rounded-2xl rounded-tr-sm py-2 px-4 max-w-[85%] text-sm">
                                            {message}
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="w-6 h-6 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center text-xs">✨</div>
                                        <div className="bg-white border border-gray-100 text-gray-800 rounded-2xl rounded-tl-sm py-3 px-4 max-w-[90%] text-sm shadow-sm whitespace-pre-wrap">
                                            {response}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {loading && (
                                <div className="space-y-4">
                                    <div className="flex justify-end">
                                        <div className="bg-gray-900 text-white rounded-2xl rounded-tr-sm py-2 px-4 max-w-[85%] text-sm opacity-70">
                                            {message}
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="w-6 h-6 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center text-xs">✨</div>
                                        <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm py-3 px-4 shadow-sm flex gap-1 items-center">
                                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-3 bg-white border-t border-gray-100">
                            <form onSubmit={handleSubmit} className="flex gap-2">
                                <input
                                    type="text"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Ask for fashion advice..."
                                    className="flex-1 bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                                    disabled={loading}
                                />
                                <button
                                    type="submit"
                                    disabled={loading || !message.trim()}
                                    className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 bg-gray-900 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-800 transition-colors pointer-events-auto"
            >
                {isOpen ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                )}
            </motion.button>
        </div>
    );
}
