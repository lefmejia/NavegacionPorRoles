import { createContext, useContext, useState } from "react";

//1. Tipado de objeto principal del contexto
export type Rol = "admin" | "common";

type User = {
    rol: Rol;
} | null;

type AuthContextType = {
    user: User | null; 
    login: (rol: Rol)=> boolean;
    logout: ()=> void;
}


//2. Creacion del contexto
const AuthContext = createContext<AuthContextType | null>(null);


//4. exposicion de contexto en forma de hook personalizdo 
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error ("useAuth debe usarse dentro de AuthProvider");
    return context;
}


//3. Crear el Provider: medio por el cual se maneja el estado global
export const AuthProvider = ({children}: {children: React.ReactNode}) => {

    //inicializacion de estado con objeto nulo(vacio)
    const [user, setUser] = useState<User>(null);

    const login = (rol: Rol): boolean => {
        const isAdmin = rol === "admin"
        setUser({rol});

        return isAdmin;
    }

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{user, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
}