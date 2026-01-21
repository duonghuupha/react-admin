import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("user");
        return saved ? JSON.parse(saved) : null;
    });

    async function login(payload) {
        // mock login tạm
        if (payload.username === "admin" && payload.password === "123456") {
            const userData = {
                id: 1,
                name: "Administrator",
                role: "ADMIN"
            };

            localStorage.setItem("token", "mock-token");
            localStorage.setItem("user", JSON.stringify(userData));
            setUser(userData);
            return userData;
        }

        throw new Error("Sai tài khoản hoặc mật khẩu");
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
