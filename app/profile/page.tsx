"use client";

import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
    const { user, loading } = useAuth();

    if (loading) return <p>Loading...</p>;
    if (!user) return null;

    const isTeacher = user.roles.some((r) => r.toLowerCase() === "teacher");

    return (
        <div className="w-full max-w-md rounded-md border border-zinc-800 p-8">
            <h1 className="text-lg font-semibold mb-6">Profile</h1>
            <dl className="flex flex-col gap-4">
                <div>
                    <dt className="text-xs uppercase tracking-wide text-zinc-500">First name</dt>
                    <dd className="mt-1">{user.name}</dd>
                </div>
                <div>
                    <dt className="text-xs uppercase tracking-wide text-zinc-500">Last name</dt>
                    <dd className="mt-1">{user.lastName}</dd>
                </div>
                <div>
                    <dt className="text-xs uppercase tracking-wide text-zinc-500">Email</dt>
                    <dd className="mt-1">{user.email}</dd>
                </div>
                {isTeacher && (
                    <>
                        <div>
                            <dt className="text-xs uppercase tracking-wide text-zinc-500">Registration number</dt>
                            <dd className="mt-1">{user.registrationNumber}</dd>
                        </div>
                        <div>
                            <dt className="text-xs uppercase tracking-wide text-zinc-500">Title</dt>
                            <dd className="mt-1">{user.title}</dd>
                        </div>
                        <div>
                            <dt className="text-xs uppercase tracking-wide text-zinc-500">Institution</dt>
                            <dd className="mt-1">{user.institution}</dd>
                        </div>
                    </>
                )}
                <div>
                    <dt className="text-xs uppercase tracking-wide text-zinc-500">Roles</dt>
                    <dd className="mt-1">{user.roles.join(", ")}</dd>
                </div>
            </dl>
        </div>
    );
}