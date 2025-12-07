import { createContext, PropsWithChildren, useEffect, useState } from "react"
import { User, users } from "../data/user-mock.data";

type AuthStatus = 'checking' | 'authenticated' | 'not-authenticated';
interface UserContextProps {
    //state
    authStatus: AuthStatus;
    isAuthenticated: boolean;
    user: User | null;
    //methods
    login: (userId: number) => boolean;
    logout: () => void;
}

export const UserContext = createContext({} as UserContextProps);

// Higher Order Component HOC
export const UserContextProvider = ({ children }: PropsWithChildren<{}>) => {
    const [authStatus, setAuthStatus] = useState<AuthStatus>('checking')
    const [user, setUser] = useState<User | null>(null);
   useEffect(() => {
    const storedUserId = localStorage.getItem('userId');    
    if (storedUserId) {
      handleLogin(Number(storedUserId));
      return;
    }
    handleLogout();
   }, [])
   
    const handleLogin = (userId: number): boolean => {
        const user = users.find(user => user.id === userId);
        if (!user) {
            setAuthStatus('not-authenticated');
            setUser(null);
            return false;

        }
        setAuthStatus('authenticated');
        localStorage.setItem('userId', String(userId));
        setUser(user);
        return true;
    }

    const handleLogout = () => {
        setAuthStatus('not-authenticated');
        localStorage.removeItem('userId');
        setUser(null);
    }

    return <UserContext value={{
        authStatus: authStatus,
        isAuthenticated: authStatus === 'authenticated',
        user: user,
        login: handleLogin,
        logout: handleLogout

    }} >
        {children}
    </UserContext>
}
