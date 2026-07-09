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

        const {user_id, fullname, token, roles = [], permissions = [], settings = []} = res.data.data;
        const userData = {
            id: user_id,
            fullname,
            roles,
            permissions
        };
        
        localStorage.setItem("token", token);
        localStorage.setItem("settings", JSON.stringify(settings));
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
