"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import { Menu, X } from "lucide-react";

const Navbar = () => {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white text-gray-800 shadow-md sticky top-0 z-40">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link href="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition">
                    💡 Idea Bank
                </Link>

                {/* Mobile menu button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-gray-600 hover:text-blue-500 transition"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Desktop links */}
                <div className="hidden md:flex space-x-6 items-center">
                    <Link href="/" className="hover:text-blue-500 font-medium transition">
                        Browse Ideas
                    </Link>
                    {user ? (
                        <>
                            <Link href="/dashboard" className="hover:text-blue-500 font-medium transition">
                                Dashboard
                            </Link>
                            <span className="text-sm text-gray-400">{user.email}</span>
                            <button
                                onClick={logout}
                                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full font-medium transition shadow-sm"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link
                            href="/login"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition shadow-lg hover:shadow-blue-500/30"
                        >
                            Admin Login
                        </Link>
                    )}
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3 animate-fade-in">
                    <Link href="/" className="block hover:text-blue-500 font-medium transition" onClick={() => setIsOpen(false)}>
                        Browse Ideas
                    </Link>
                    {user ? (
                        <>
                            <Link href="/dashboard" className="block hover:text-blue-500 font-medium transition" onClick={() => setIsOpen(false)}>
                                Dashboard
                            </Link>
                            <p className="text-sm text-gray-400">{user.email}</p>
                            <button
                                onClick={() => { logout(); setIsOpen(false); }}
                                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full font-medium transition shadow-sm w-full"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link
                            href="/login"
                            className="block text-center bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition"
                            onClick={() => setIsOpen(false)}
                        >
                            Admin Login
                        </Link>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
