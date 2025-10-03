import { useEffect, useMemo, useState } from "react";
import { AuthContext } from "./auth-context";
import { AuthService } from "../services/auth.service";

export default function AuthProvider({ children }) {
    const [token, setToken] = useState(() => {
        const raw = localStorage.getItem("token");
        if (!raw || raw === "null" || raw === "undefined") return null;
        return raw;
    });
    const [user, setUser] = useState(() => {
        const raw = localStorage.getItem("user");
        if (!raw || raw === "null" || raw === "undefined") return null;
        try {
            return JSON.parse(raw);
        } catch {
            return null;
        }
    });

    useEffect(() => {
        if (token) localStorage.setItem("token", token);
        else localStorage.removeItem("token");
    }, [token]);

    useEffect(() => {
        if (user) localStorage.setItem("user", JSON.stringify(user));
        else localStorage.removeItem("user");
    }, [user]);

    const signin = async (email, password) => {
        const res = await AuthService.signIn(email, password);
        setToken(res.token);
        setUser(res.user);
    };

    const signup = async (name, email, password) => {
        const res = await AuthService.signUp(name, email, password);
        setToken(res.token);
        setUser(res.user);
    };

    const signout = () => {
        setToken(null);
        setUser(null);
    };

    const value = useMemo(
        () => ({ token, user, signin, signup, signout }),
        [token, user]
    );

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
}
