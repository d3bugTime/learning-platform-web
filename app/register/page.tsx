"use client";

import { SubmitEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";

export default function RegisterPage() {
    const router = useRouter();
    const [form, setForm] = useState({ email: "", password: "", name: "", lastName: "" });
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    function update(field: string) {
        return (e: React.ChangeEvent<HTMLInputElement>) =>
            setForm((f) => ({ ...f, [field]: e.target.value }));
    }

    async function handleSubmit(e: SubmitEvent) {
        e.preventDefault();
        setError(null);
        setSubmitting(true);
        try {
            await apiFetch("/api/auth/register", { method: "POST", body: JSON.stringify(form) });
            router.push("/login");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Registration failed.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="max-w-sm mx-auto mt-16 p-6">
            <h1 className="text-xl font-medium mb-6">Create an account</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input placeholder="First name" value={form.name} onChange={update("name")} required className="border rounded px-3 py-2" />
                <input placeholder="Last name" value={form.lastName} onChange={update("lastName")} required className="border rounded px-3 py-2" />
                <input type="email" placeholder="Email" value={form.email} onChange={update("email")} required className="border rounded px-3 py-2" />
                <input type="password" placeholder="Password" value={form.password} onChange={update("password")} required className="border rounded px-3 py-2" />
                {error && <p className="text-red-600 text-sm">{error}</p>}
                <button type="submit" disabled={submitting} className="bg-black text-white rounded px-3 py-2 disabled:opacity-50">
                    {submitting ? "Creating account..." : "Sign up"}
                </button>
            </form>
        </main>
    );
}