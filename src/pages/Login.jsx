import { useState } from "react";
import { replace, useNavigate } from "react-router-dom";
import {useToast} from "../context/ToastContext";
import { useAuth } from "../auth/AuthContext";
import "../styles/login.css";

function Login() {
    const navigate = useNavigate();
    const {toast} = useToast();
    const {login} = useAuth();

    const [form, setForm] = useState({
        username: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;
        setForm((prevForm) => ({
            ...prevForm,
            [name]: value,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if(!form.username || !form.password) {
            toast.error("Vui lòng điền đầy đủ thông tin.");
            return;
        }

        try{
            setLoading(true);
            await login({
                username: form.username,
                password: form.password
            });
            toast.success("Đăng nhập thành công!");
            navigate("/", { replace: true });
        }catch(error){
            toast.error(error.message || "Đăng nhập thất bại. Vui lòng thử lại.");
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
                        <span className="logo-bold">IVYVET</span>Center
                    </div>
                </div>

                <div className="login-card">
                    <p className="login-title">
                        Đăng nhập để bắt đầu phiên làm việc
                    </p>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group-login">
                            <input
                                type="text"
                                name="username"
                                placeholder="Tên đăng nhập"
                                value={form.username}
                                onChange={handleChange}
                                autoComplete="username"
                            />
                            <span className="form-icon bi bi-person"></span>
                        </div>

                        <div className="form-group-login">
                            <input
                                type="password"
                                name="password"
                                placeholder="Mật khẩu"
                                value={form.password}
                                onChange={handleChange}
                                autoComplete="current-password"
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
