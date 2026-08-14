"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { apiFetch } from "@/lib/api";

interface UserSummary {
    id: number;
    email: string;
    name: string;
    lastName: string;
    roles: string[];
    registrationNumber?: string;
    title?: string;
    institution?: string;
}

interface ProfileData {
    name: string;
    lastName: string;
    email: string;
    password?: string;
    registrationNumber?: string;
    title?: string;
    institution?: string;
}

interface AuthContextType {
    user: UserSummary | null;
    token: string | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
    updateProfile: (data: ProfileData) => Promise<void>;
    deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(() =>
        typeof window !== "undefined" ? localStorage.getItem("token") : null
    );
    const [user, setUser] = useState<UserSummary | null>(null);
    const [loading, setLoading] = useState(() => token !== null);

    useEffect(() => {
        if (token) {
            apiFetch<UserSummary>("/api/users/me", { token })
                .then(setUser)
                .catch(() => {
                    localStorage.removeItem("token");
                    setToken(null);
                })
                .finally(() => setLoading(false));
        }
    }, [token]);

    async function login(email: string, password: string) {
        const data = await apiFetch<{ token: string; user: UserSummary }>("/api/auth/login", {
            method: "POST",
            body: JSON.stringify({ email, password }),
        });
        localStorage.setItem("token", data.token);
        setToken(data.token);
        setUser(data.user);
    }

    function logout() {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
    }

    async function updateProfile(data: ProfileData) {
        const updated = await apiFetch<UserSummary>("/api/users/me", {
            method: "PUT",
            token,
            body: JSON.stringify(data),
        });
        setUser(updated);
    }

    async function deleteAccount() {
        await apiFetch<void>("/api/users/me", { method: "DELETE", token });
        logout();
    }

    return (
        <AuthContext.Provider value={{ user, token, loading, login, logout, updateProfile, deleteAccount }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
    return ctx;
}