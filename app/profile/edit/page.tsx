"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function EditProfilePage() {
    const { user, loading, updateProfile } = useAuth();
    const router = useRouter();
    const [form, setForm] = useState({
        name: "",
        lastName: "",
        email: "",
        password: "",
        registrationNumber: "",
        title: "",
        institution: "",
    });
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (user) {
            setForm({
                name: user.name,
                lastName: user.lastName,
                email: user.email,
                password: "",
                registrationNumber: user.registrationNumber ?? "",
                title: user.title ?? "",
                institution: user.institution ?? "",
            });
        }
    }, [user]);

    if (loading) return <p>Loading...</p>;
    if (!user) return null;
    const currentUser = user;
    const isTeacher = currentUser.roles.some((r) => r.toLowerCase() === "teacher");

    const dirty =
        form.name !== currentUser.name ||
        form.lastName !== currentUser.lastName ||
        form.email !== currentUser.email ||
        form.password !== "" ||
        form.registrationNumber !== (currentUser.registrationNumber ?? "") ||
        form.title !== (currentUser.title ?? "") ||
        form.institution !== (currentUser.institution ?? "");

    function reset() {
        setForm({
            name: currentUser.name,
            lastName: currentUser.lastName,
            email: currentUser.email,
            password: "",
            registrationNumber: currentUser.registrationNumber ?? "",
            title: currentUser.title ?? "",
            institution: currentUser.institution ?? "",
        });
        setError(null);
    }

    function update(field: string) {
        return (e: React.ChangeEvent<HTMLInputElement>) =>
            setForm((f) => ({ ...f, [field]: e.target.value }));
    }

    function Field({
        label,
        field,
        type = "text",
        placeholder,
        required,
    }: {
        label: string;
        field: keyof typeof form;
        type?: string;
        placeholder?: string;
        required?: boolean;
    }) {
        return (
            <label className="flex flex-col gap-1">
                <span className="text-sm text-zinc-400">{label}</span>
                <input
                    type={type}
                    placeholder={placeholder}
                    value={form[field]}
                    onChange={update(field)}
                    required={required}
                    className="rounded border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100 placeholder-zinc-500"
                />
            </label>
        );
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setSubmitting(true);
        try {
            const payload: {
                name: string;
                lastName: string;
                email: string;
                password?: string;
                registrationNumber?: string;
                title?: string;
                institution?: string;
            } = {
                name: form.name,
                lastName: form.lastName,
                email: form.email,
            };
            if (form.password) payload.password = form.password;
            if (isTeacher) {
                payload.registrationNumber = form.registrationNumber;
                payload.title = form.title;
                payload.institution = form.institution;
            }
            await updateProfile(payload);
            router.push("/profile");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Update failed.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="w-full max-w-md rounded-md border border-zinc-800 p-8">
            <h1 className="text-lg font-semibold mb-6">Edit profile</h1>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <Field label="First name" field="name" required />
                <Field label="Last name" field="lastName" required />
                <Field label="Email" field="email" type="email" required />
                <Field label="Password" field="password" type="password" placeholder="Leave blank to keep current" />
                {isTeacher && (
                    <>
                        <Field label="Registration number" field="registrationNumber" />
                        <Field label="Title" field="title" />
                        <Field label="Institution" field="institution" />
                    </>
                )}
                {error && <p className="text-sm text-red-400">{error}</p>}
                <div className="mt-2 flex gap-3">
                    <button
                        type="button"
                        onClick={reset}
                        className="flex-1 rounded border border-zinc-700 px-3 py-2 text-sm hover:bg-zinc-900"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={!dirty || submitting}
                        className="flex-1 rounded bg-zinc-100 px-3 py-2 text-sm text-zinc-900 disabled:opacity-40"
                    >
                        {submitting ? "Updating..." : "Update"}
                    </button>
                </div>
            </form>
        </div>
    );
}