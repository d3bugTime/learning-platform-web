"use client";

import { SubmitEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
    const { login } = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e: SubmitEvent) {
       e.preventDefault();
       setError(null);
       setSubmitting(true);
       try {
           await login(email, password);
           router.push("/dashboard");
       } catch {
           setError("Invalid email or password");
       } finally {
           setSubmitting(false);
       }
    }

    return (
        <main className="max-w-sm mx-auto mt-16 p-6">
            <h1 className="text-xl font-medium mb-6">Log in</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="border rounded px-3 py-2"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="border rounded px-3 py-2"
                />
                {error && <p className="text-red-600 text-sm">{error}</p>}
                <button
                    type="submit"
                    disabled={submitting}
                    className="bg-black text-white rounded px-3 py-2 disabled:opacity-50"
                >
                    {submitting ? "Loggin in..." : "Log in"}
                </button>
            </form>
        </main>
    );
}