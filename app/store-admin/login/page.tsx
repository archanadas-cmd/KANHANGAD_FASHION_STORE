"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function StoreAdminLogin() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPass, setShowPass] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const res = await fetch("/api/store-owner/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();
            if (!res.ok) { setError(data.error || "Login failed"); return; }
            router.push("/store-admin/dashboard");
        } catch {
            setError("Network error. Try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-gray-950 flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-10">
                    <p className="text-xs text-gray-500 uppercase tracking-[0.3em] mb-2">Kanhangad Fashion</p>
                    <h1 className="text-3xl font-bold text-white font-heading">Store Portal</h1>
                    <p className="text-gray-400 text-sm mt-2">Login to manage your store</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-gray-900 rounded-2xl p-8 border border-gray-800 shadow-2xl space-y-5">
                    <div>
                        <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-white/50 transition-colors"
                            placeholder="store@kanhangad.fashion"
                        />
                    </div>

                    <div>
                        <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Password</label>
                        <div className="relative">
                            <input
                                type={showPass ? "text" : "password"}
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 pr-12 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-white/50 transition-colors"
                                placeholder="••••••••"
                            />
                            <button type="button" onClick={() => setShowPass(v => !v)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white text-xs">
                                {showPass ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    {error && <p className="text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-lg px-4 py-3">{error}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-white text-gray-900 font-semibold py-3 rounded-xl hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Logging in…" : "Login to Dashboard"}
                    </button>
                </form>

                <p className="text-center text-gray-600 text-xs mt-6">
                    <a href="/" className="hover:text-gray-400 transition-colors">← Back to main site</a>
                </p>
            </div>
        </main>
    );
}
