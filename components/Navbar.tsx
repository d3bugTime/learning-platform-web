"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
    const { user, logout } = useAuth();
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    function handleLogout() {
        logout();
        setOpen(false);
        router.push("/login");
    }

    return (
        <header className="border-b">
            <nav className="flex h-14 items-center justify-between px-6">
                <Link href="/dashboard" className="text-sm font-semibold uppercase tracking-wide">
                    Home
                </Link>

                {user ? (
                    <div className="relative" ref={menuRef}>
                        <button
                            type="button"
                            onClick={() => setOpen((o) => !o)}
                            className="flex items-center gap-1 text-sm font-semibold uppercase tracking-wide"
                        >
                            {user.name}
                            <span className="text-xs">{open ? "▲" : "▼"}</span>
                        </button>
                        {open && (
                            <div className="absolute right-0 mt-2 w-40 rounded-md border border-zinc-700 bg-zinc-900 py-1 shadow-lg">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setOpen(false);
                                        router.push("/profile");
                                    }}
                                    className="block w-full px-4 py-2 text-left text-sm text-zinc-200 hover:bg-zinc-800"
                                >
                                    Profile
                                </button>
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="block w-full px-4 py-2 text-left text-sm text-zinc-200 hover:bg-zinc-800"
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="flex items-center gap-6">
                        <Link href="/register" className="text-sm font-semibold uppercase tracking-wide hover:underline">
                            Register
                        </Link>
                        <Link href="/login" className="text-sm font-semibold uppercase tracking-wide hover:underline">
                            Login
                        </Link>
                    </div>
                )}
            </nav>
        </header>
    );
}