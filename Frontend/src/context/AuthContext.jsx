import { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        try {
            const storedUser = localStorage.getItem("user");

            if (
                !storedUser ||
                storedUser === "undefined" ||
                storedUser === "null"
            ) {
                return null;
            }

            return JSON.parse(storedUser);
        } catch (error) {
            console.error("Error parsing stored user:", error);
            localStorage.removeItem("user");
            return null;
        }
    });

    const login = (userData, token) => {
        try {
            if (!userData) {
                console.error("Invalid user data");
                return;
            }

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(userData));

            setUser(userData);
        } catch (error) {
            console.error("Login storage error:", error);
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

export default AuthContext;