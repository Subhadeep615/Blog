import { createContext, useContext, useEffect, useState } from "react"
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


axios.defaults.withCredentials = true;
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {

    const navigate = useNavigate();
    const [user, setUser] = useState(null)
    const [input,setInput] = useState('')
    const [showUserLogin,setShowUserLogin] = useState(false)
    const [blogs, setBlogs] = useState([])

    // fetch users
    const fetchUser = async () => {
        try {
           const response = await axios.get('/api/user/profile')
           if(response?.data?.success){
                setUser(response.data.data)
           }else{
                setUser(null)
           }
        } catch (error) {
            setUser(null)
        }
    }

    // fetch blogs 
    const fetchBlog = async () => {
        try {
            const response = await axios.get('/api/blog/list')
            if(response?.data?.success){
                setBlogs(response.data.data)
            }else{
                setBlogs([])
            }
        } catch (error) {
            setBlogs([])
        }
    }

    useEffect(()=>{
        fetchBlog()
        fetchUser()
    },[])

    const value = {
        navigate,blogs,

        user,setUser,

        input,setInput,

        showUserLogin,setShowUserLogin,

        fetchBlog,fetchUser
    }
    return <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
}

export const useAppContext = () => {
    return useContext(AppContext)
}