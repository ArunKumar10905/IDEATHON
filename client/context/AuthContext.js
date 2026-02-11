"use client";

import { createContext, useState, useEffect, useContext } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import {
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../utils/firebase";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                const token = await currentUser.getIdToken();
                setUser({
                    uid: currentUser.uid,
                    email: currentUser.email,
                    displayName: currentUser.displayName,
                    token,
                });
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const login = async (email, password) => {
        try {
            setLoading(true);
            await signInWithEmailAndPassword(auth, email, password);
            toast.success("Login Successful!");
            router.push("/dashboard");
        } catch (error) {
            console.error("Login error:", error);
            let errorMsg = "Login Failed";
            if (error.code === "auth/user-not-found") {
                errorMsg = "No account found with this email";
            } else if (error.code === "auth/wrong-password" || error.code === "auth/invalid-credential") {
                errorMsg = "Invalid email or password";
            }
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            await signOut(auth);
            setUser(null);
            toast.info("Logged out successfully");
            router.push("/");
        } catch (error) {
            console.error("Logout error:", error);
            toast.error("Logout Failed");
        }
    };

    const getToken = async () => {
        if (auth.currentUser) {
            return await auth.currentUser.getIdToken(true);
        }
        return null;
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading, getToken }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
