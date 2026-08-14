"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";

const links = [
    { href: "/profile", label: "Profile" },
    { href: "/profile/edit", label: "Edit" },
    { href: "/profile/delete", label: "Delete" },
];

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!loading && !user) router.push("/login");
    }, [loading, user, router]);

    if (loading) return <p className="p-6">Loading...</p>;
    if (!user) return null;

    return (
        <div className="flex min-h-[calc(100vh-3.5rem)]">
            <aside className="w-48 shrink-0 border-r px-3 py-6">
                <nav className="flex flex-col gap-1">
                    {links.map((link) => {
                        const active = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`rounded px-3 py-2 text-sm ${
                                    active
                                        ? "bg-zinc-800 font-medium text-zinc-100"
                                        : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                                }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>
            </aside>
            <main className="flex flex-1 items-start justify-center px-6 py-10">{children}</main>
        </div>
    );
}