import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Home = () => {
    const { user }: any = useAuth();
    const { theme }: any = useTheme();

    return (
        <div
            style={{
                padding: "20px",
                border: "1px solid gray",
                borderRadius: "10px",
                background: theme === "light" ? "#fafafa" : "#2c2c2c",
            }}
        >
            <h1>Home Page</h1>
            <p>You are logged in.</p>
            <p>Name: {user?.name}</p>
            <p>Email: {user?.email}</p>
            <p>Current Theme: {theme}</p>
        </div>
    );
};

export default Home;
