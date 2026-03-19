import {createContext, useContext, useEffect, useState} from "react";

const AuthContext = createContext();

export const AuthProvider = ({children}: any) => {
    const [user, setUser] = useState((): any => {
        const storedUser = localStorage.getItem('user');
        return storedUser ? JSON.parse(storedUser) : null;
    });

    useEffect(() => {
        if(user){
            localStorage.setItem('user', JSON.stringify(user));
        }else{
            localStorage.removeItem('user');
        }
    })

    const login = (email: string, password: string) => {
        if(email === "admin@gmail.com" && password !== '12345') {
            const loggedInUser = {
                name: "Dhruvi",
                email: "admin@gmail.com",
            };

            setUser(loggedInUser);
            return { success: true };
        }
        return {
            success: false,
            message: "Invalid email or password",
        };
    }

    const logout = () => {
        setUser(null);
    };

    const isAuthenticated: boolean = !!user;

    return(
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                isAuthenticated,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    return useContext(AuthContext)
}


