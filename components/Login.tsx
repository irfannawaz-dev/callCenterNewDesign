import React, { useState } from 'react';

interface LoginProps {
    onLogin: (username, password) => Promise<void>;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [username, setUsername] = useState('asad_b');
    const [password, setPassword] = useState('password');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await onLogin(username, password);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unknown error occurred.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-white">
            {/* Left Panel - Image */}
            <div
                className="hidden lg:block w-1/2 bg-cover bg-center relative"
                style={{ backgroundImage: "url('https://storage.googleapis.com/garden-prod/agora/project_showcase_665a3d463200b21a32064161/665b6f3c3200b2024709d669.jpeg')" }}
            >
                <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                <div className="relative z-10 flex flex-col justify-center items-center h-full text-white text-center p-12">
                     <div className="mb-6">
                        <span className="text-5xl font-bold text-white tracking-wider drop-shadow-lg">LAS</span>
                    </div>
                    <h1 className="text-4xl font-bold drop-shadow-lg">Working towards access to justice</h1>
                </div>
            </div>

            {/* Right Panel - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
                <div className="w-full max-w-md">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-800">Call Center CMS</h2>
                        <p className="text-gray-500 mt-2">Sign in to your agent dashboard</p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
                        <div className="mb-4">
                            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                                Username
                            </label>
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1E63F0] focus:border-transparent transition"
                                placeholder="Enter your username"
                                required
                            />
                        </div>
                        <div className="mb-6">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1E63F0] focus:border-transparent transition"
                                placeholder="Enter your password"
                                required
                            />
                        </div>

                        {error && (
                            <p className="text-red-500 text-sm text-center mb-4 bg-red-50 p-3 rounded-lg">{error}</p>
                        )}

                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center">
                                <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-[#1E63F0] focus:ring-[#1E63F0] border-gray-300 rounded" />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                                    Remember me
                                </label>
                            </div>
                            <div className="text-sm">
                                <a href="#" className="font-medium text-[#1E63F0] hover:text-[#1852c9]">
                                    Forgot password?
                                </a>
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-[#1E63F0] hover:bg-[#1852c9] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1E63F0] disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
                            >
                                {isLoading ? 'Signing In...' : 'Sign In'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};