'use client';

import { useState } from 'react';

export default function FashionChatDemo() {
    const [message, setMessage] = useState('');
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        setLoading(true);
        setResponse('');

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
        <div className="max-w-2xl mx-auto p-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Fashion Assistant Demo
                </h2>
                <p className="text-gray-600 mb-6">
                    Ask me about outfit suggestions for any occasion!
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Your Question
                        </label>
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none"
                            rows={3}
                            placeholder="e.g., What should I wear to a college party?"
                            disabled={loading}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading || !message.trim()}
                        className="w-full bg-gray-900 text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Getting suggestions...' : 'Get Fashion Advice'}
                    </button>
                </form>

                {response && (
                    <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <h3 className="text-sm font-medium text-gray-700 mb-2">
                            Fashion Assistant:
                        </h3>
                        <p className="text-gray-900 whitespace-pre-wrap">{response}</p>
                    </div>
                )}

                <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="text-sm font-medium text-gray-700 mb-3">
                        Try asking:
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li>• &quot;What should I wear to a wedding?&quot;</li>
                        <li>• &quot;I need something for a college party&quot;</li>
                        <li>• &quot;Suggest a casual outfit for everyday wear&quot;</li>
                        <li>• &quot;What&apos;s good for a formal event?&quot;</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
