import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Login = () => {
    const { login }: any = useAuth();
    const { theme }: any = useTheme();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");

    const handleChange = (e: any) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e: any) => {
        e.preventDefault();

        const result = login(formData.email, formData.password);

        if (result.success) {
            setError("");
        } else {
            setError(result.message);
        }
    };

    return (
        <div
            style={{
                maxWidth: "350px",
                margin: "50px auto",
                padding: "20px",
                border: "1px solid gray",
                borderRadius: "10px",
                background: theme === "light" ? "#f9f9f9" : "#333",
            }}
        >
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "10px" }}>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter email"
                        value={formData.email}
                        onChange={handleChange}
                        style={{ width: "100%", padding: "8px" }}
                    />
                </div>

                <div style={{ marginBottom: "10px" }}>
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleChange}
                        style={{ width: "100%", padding: "8px" }}
                    />
                </div>

                <button type="submit" style={{ width: "100%", padding: "10px" }}>
                    Login
                </button>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <p>Email: admin@gmail.com</p>
            <p>Password: 123456</p>
        </div>
    );
};

export default Login;
