import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
    const { user, logout }: any = useAuth();
    const { theme, toggleTheme }: any = useTheme();

    return (
        <nav
            style={{
                padding: "15px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                background: theme === "light" ? "#eaeaea" : "#444",
                borderRadius: "8px",
                marginBottom: "20px",
            }}
        >
            <h2>My App</h2>

            <div>
                <span style={{ marginRight: "15px" }}>Welcome, {user?.name}</span>

                <button onClick={toggleTheme} style={{ marginRight: "10px" }}>
                    Switch to {theme === "light" ? "Dark" : "Light"} Mode
                </button>

                <button onClick={logout}>Logout</button>
            </div>
        </nav>
    );
};

export default Navbar;
