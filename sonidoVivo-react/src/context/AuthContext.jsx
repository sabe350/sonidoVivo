import { useEffect, useState, createContext, useContext } from "react";

const AuthContext = createContext();

function hasAdmin(token){
    if(!token) return false
    try {
        const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
        const payload = JSON.parse(atob(base64))
        const roles = [payload.role, payload.rol, payload.roles, payload.authorities]
            .flat()
            .filter(Boolean)
            .map(r => typeof r === 'string' ? r : r.authority)

        return roles.some(r => r === 'ADMIN' || r === 'ROLE_ADMIN')
    } catch {
        return false
    }
}

const AuthProvider = ({children}) => {
    const [token, setToken] = useState(() => localStorage.getItem("token"));

    const isAuthenticated = !!token
    const isAdmin = hasAdmin(token)

    const login = (newToken) => {
        localStorage.setItem("token", newToken)
        setToken(newToken)
    }

    const logout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("carrito-de-compras")
        setToken(null)
    }

    return <AuthContext.Provider value={{isAuthenticated, isAdmin, login, logout}}>{children}</AuthContext.Provider>;
};

const useAuth = () => useContext(AuthContext)

export { AuthContext, AuthProvider, useAuth };