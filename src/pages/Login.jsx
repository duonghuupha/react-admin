import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import {useToast} from "../context/ToastContext";
import "../styles/login.css";

function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const {toast} = useToast();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        const form = e.target;
        const username = form.username.value.trim();
        const password = form.password.value.trim();
    
        if(!username){
            toast.warning("Vui lòng nhập tên đăng nhập");
            form.username.focus();
            return;
        }

        if(!password){
            toast.warning("Vui lòng nhập mật khẩu đăng nhập");
            form.password.focus();
            return;
        }

        setLoading(true);

        try{
            await login({username, password});
            toast.success("Đăng nhập thành công");
            navigate("/");
        }catch(err){
            toast.error("Sai tài khoản hoặc mật khẩu");
        }finally{
            setLoading(false);
        }
    }

    return (
        <div className="login-page">
            <div className="login-box">
                {/* LOGO + TÊN HỆ THỐNG */}
                <div className="login-logo">
                    <div className="logo-icon">
                        <i className="bi bi-lightning-charge-fill"></i>
                    </div>
                    <div className="logo-text">
                        <span className="logo-bold">Admin</span>Panel
                    </div>
                </div>

                <div className="login-card">
                    <p className="login-title">
                        Đăng nhập để bắt đầu phiên làm việc
                    </p>

                    {error && <div className="login-error">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group-login">
                            <input
                                type="text"
                                name="username"
                                placeholder="Tên đăng nhập"
                            />
                            <span className="form-icon bi bi-person"></span>
                        </div>

                        <div className="form-group-login">
                            <input
                                type="password"
                                name="password"
                                placeholder="Mật khẩu"
                            />
                            <span className="form-icon bi bi-lock"></span>
                        </div>

                        <button
                            type="submit"
                            className="btn-login"
                            disabled={loading}
                        >
                            {loading ? "Đang đăng nhập..." : "Đăng nhập"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;
