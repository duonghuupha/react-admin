import { createContext, useContext, useState } from "react";
import { loginApi } from "../api/auth.api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("user");
        return saved ? JSON.parse(saved) : null;
    });

    async function login(payload) {
        const res = await loginApi(payload);
        if(res.data.status === "error"){
            throw new Error(res.data.message || "Đăng nhập thất bại");
        }

        const userData = [res.data.data.fullname, res.data.data.user_id];
        const token = res.data.data.token;
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
    }

    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

// 🔴 EXPORT NÀY BẮT BUỘC PHẢI CÓ
export function useAuth() {
    return useContext(AuthContext);
}
