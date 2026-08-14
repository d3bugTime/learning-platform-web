"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function DeleteProfilePage() {
    const { user, loading, deleteAccount } = useAuth();
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    if (loading) return <p>Loading...</p>;
    if (!user) return null;

    async function handleDelete() {
        setError(null);
        setSubmitting(true);
        try {
            await deleteAccount();
            router.push("/");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Delete failed.");
            setSubmitting(false);
        }
    }

    return (
        <div className="w-full max-w-md rounded-md border border-zinc-800 p-8">
            <h1 className="text-lg font-semibold mb-4">Delete account</h1>
            <p className="text-sm text-zinc-400">
                This will permanently delete your account (<span className="text-zinc-200">{user.email}</span>). This
                action cannot be undone.
            </p>
            {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
            <button
                type="button"
                onClick={handleDelete}
                disabled={submitting}
                className="mt-6 w-full rounded bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700 disabled:opacity-40"
            >
                {submitting ? "Deleting..." : "Delete my account"}
            </button>
        </div>
    );
}