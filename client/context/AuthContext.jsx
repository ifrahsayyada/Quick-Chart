import { createContext, useState, useEffect, useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast"
import { io } from "socket.io-client"

const backendUrl = import.meta.env.VITE_BACKEND_URL;
axios.defaults.baseURL = backendUrl;
export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [authUser, setAuthUser] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState(null);
    const [socket, setSocket] = useState(null);

    //connect socket to handle socekt conn and online users updates
    const connectSocket = useCallback((userData) => {
        if (!userData || socket?.connected) return;
        const newSocket = io(backendUrl, {
            query: {
                userId: userData._id
            }
        });
        newSocket.connect();
        setSocket(newSocket);
        newSocket.on("getOnlineUser", (userIds) => {
            setOnlineUsers(userIds);
        });
    }, [socket])

    // check is user is auth and if so then set the user data and connect to socket
    const checkAuth = useCallback(async () => {
        try {
            const { data } = await axios.get("/api/auth/check");
            if (data.success) {
                setAuthUser(data.user)
                connectSocket(data.user)
            }
        } catch (error) {
            // Don't show error toast for expected auth failures (401/403)
            if (error.response?.status !== 401 && error.response?.status !== 403) {
                toast.error(error.response?.data?.message || error.message)
            }
            console.log("Auth check failed:", error.response?.data?.message || error.message)
        }
    }, [connectSocket])

    //login function to handle user auth and socket connec
    const login = async (state, credentials) => {
        try {
            // Prepare the payload based on the state (signup vs login)
            let payload = {
                email: credentials.email,
                password: credentials.password
            };

            // Only include fullName and bio for signup
            if (state === 'signup') {
                payload.fullName = credentials.fullName;
                if (credentials.bio) {
                    payload.bio = credentials.bio;
                }
            }

            const { data } = await axios.post(`/api/auth/${state}`, payload);
            if (data.success) {
                setAuthUser(data.userData);
                connectSocket(data.userData);
                axios.defaults.headers.common["token"] = data.token;
                setToken(data.token);
                localStorage.setItem("token", data.token)
                toast.success(data.message)
                return true; // Return success
            } else {
                toast.error(data.message)
                return false; // Return failure
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
            return false; // Return failure
        }
    }
    //log out fnctn
    const logout = async () => {
        localStorage.removeItem("token");
        setToken(null);
        setAuthUser(null);
        axios.defaults.headers.common["token"] = null;
        toast.success("logged out successfully")
        if (socket) {
            socket.disconnect();
        }
    }
    //update profile
    const updateProfile = async (body) => {

        try {
            const { data } = await axios.put("/api/auth/update-profile", body);
            if (data.success) {
                setAuthUser(data.user);
                toast.success("profile updates successfully")
            }
        } catch (error) {
            toast.error(error.message)
        }
    }




    useEffect(() => {
        if (token) {
            axios.defaults.headers.common["token"] = token;
            checkAuth();
        } else {
            delete axios.defaults.headers.common["token"];
        }
    }, [token, checkAuth])

    const value = {
        axios,
        authUser,
        onlineUsers,
        checkAuth,
        socket,
        login,
        logout,
        updateProfile
    }
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}