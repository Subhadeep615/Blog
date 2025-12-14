import { useEffect } from "react";
import { useAppContext } from "../context/AppContext";


const ProtectedRoutes = ({ children }) => {

    const { user, navigate, setShowUserLogin } = useAppContext();

    useEffect(() => {
        if (!user) {
            navigate('/');
            setShowUserLogin(true);
        }
    }, [user]);

    if (!user) return null;

    return <>{children}</>;
}

export default ProtectedRoutes;