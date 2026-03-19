import {AuthProvider} from "../context/AuthContext.tsx";
import {ThemeProvider} from "../context/ThemeContext.tsx";

const AppProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <AuthProvider>
            <ThemeProvider>
                {children}
            </ThemeProvider>
        </AuthProvider>
    )
}

export default AppProvider;
