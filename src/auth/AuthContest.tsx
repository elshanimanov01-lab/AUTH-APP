import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from 'react';
import { MOCK_USERS } from "./mockUsers"
import { registerTokenGetter } from "../api/client";

export type User = {
    id: string;
    email: string;
    role: "user" | "admin";
};
export type AuthContextValue = {
    user: User | null;
    accessToken: string | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [accessToken, setAccessToken] = useState<string | null>(null);
    useEffect(() => {
        registerTokenGetter(() => accessToken)
    }, [accessToken]);
    const login = useCallback(async (email: string, password: string) => {
        await new Promise((r) => setTimeout(r, 400));
        const found = MOCK_USERS.find(
            (u) => u.email === email && u.password,
        );
        if (!found) {
            throw new Error("Email ve ya parol sehdir.");
        }
        const nextUser: User = {
            id: found.id,
            email: found.email,
            role: found.role,
        };
        setUser(nextUser);
        setAccessToken(
            `mock.${btoa(JSON.stringify({ sub: nextUser.id, role: nextUser.role }))}.sig`,

        );
    }, []);
    const logout = useCallback(() => {
        setUser(null);
        setAccessToken(null);
    }, []);
    const value = useMemo<AuthContextValue>(() => ({
        user,
        accessToken,
        login,
        logout,
    }),
        [user, accessToken, login, logout],
    )
    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
}

export function useAuth(): AuthContextValue {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error("useAuth yalniz <AuthProvider> icinde islemelidir.");

    }
    return ctx;
}