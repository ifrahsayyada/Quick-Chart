import React, { useState, useContext } from 'react'
import assets from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'

const LoginPage = () => {
    const [currState, setCurrState] = useState('Sign up') // 'Sign up' | 'Login'
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [bio, setBio] = useState('')
    const [isDataSubmitted, setIsDataSubmitted] = useState(false);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate()

    const switchMode = (newMode) => {
        setCurrState(newMode)
        setIsDataSubmitted(false)
        // Clear form fields when switching modes
        setFullName('')
        setEmail('')
        setPassword('')
        setBio('')
    }

    const onSubmitHandler = async (event) => {
        event.preventDefault()

        if (currState === 'Sign up' && !isDataSubmitted) {
            // If this is data submitted it it is false then it will make it true
            setIsDataSubmitted(true)
        } else {
            // Final submission (Login or Sign up with bio completed)
            const authMode = currState === 'Sign up' ? 'signup' : 'login';
            const success = await login(authMode, { fullName, email, password, bio });
            if (success) {
                navigate('/')
            }
        }
    }

    return (
        <div className='min-h-screen bg-cover bg-center flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl'>

            {/* --------- left --------- */}
            <img src={assets.logo_big} alt="" className='w-[min(30vw,250px)]' />

            {/* --------- right --------- */}
            <form onSubmit={onSubmitHandler} className='border-2 bg-white/8 text-white border-gray-500 p-6 flex flex-col gap-6 rounded-lg shadow-lg'>
                <div className="flex justify-between items-center">
                    <h2 className="font-medium text-2xl">{currState}</h2>
                    <div className="flex gap-2">
                        <button type="button" onClick={() => switchMode('Login')} className="text-sm px-3 py-1 rounded bg-transparent border border-gray-600">Login</button>
                        <button type="button" onClick={() => switchMode('Sign up')} className="text-sm px-3 py-1 rounded bg-transparent border border-gray-600">Sign up</button>
                    </div>
                </div>

                {/* Basic fields for both Sign up and Login */}
                {!isDataSubmitted && (
                    <>
                        {currState === 'Sign up' && (
                            <input
                                onChange={(e) => setFullName(e.target.value)}
                                value={fullName}
                                type="text"
                                className="bg-transparent border border-gray-600 p-2 rounded text-white focus:outline-none"
                                placeholder="Full Name"
                                required
                            />
                        )}
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            type="email"
                            placeholder="Email Address"
                            required
                            className="bg-transparent border border-gray-600 p-2 rounded text-white focus:outline-none"
                        />
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            type="password"
                            placeholder="Password"
                            required
                            className="bg-transparent border border-gray-600 p-2 rounded text-white focus:outline-none"
                        />
                    </>
                )}

                {/* Bio textarea - only for Sign up after data submitted */}
                {currState === "Sign up" && isDataSubmitted && (
                    <textarea
                        onChange={(e) => setBio(e.target.value)}
                        value={bio}
                        rows={4}
                        className="bg-transparent border border-gray-600 p-2 rounded text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
                        placeholder="Provide a short bio..."
                        required
                    />
                )}

                {/* Submit button */}
                <button
                    type="submit"
                    className="py-3 bg-gradient-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer"
                >
                    {currState === "Sign up"
                        ? (isDataSubmitted ? "Create Account" : "Continue")
                        : "Login Now"
                    }
                </button>

                {/* Toggle between Sign up and Login */}
                <div className="text-center text-sm">
                    {currState === "Sign up" ? (
                        <p className="text-gray-300">
                            Already have an account?{" "}
                            <button
                                type="button"
                                onClick={() => switchMode('Login')}
                                className="text-violet-400 hover:text-violet-300 underline cursor-pointer"
                            >
                                Log in
                            </button>
                        </p>
                    ) : (
                        <p className="text-gray-300">
                            Don't have an account?{" "}
                            <button
                                type="button"
                                onClick={() => switchMode('Sign up')}
                                className="text-violet-400 hover:text-violet-300 underline cursor-pointer"
                            >
                                Sign up
                            </button>
                        </p>
                    )}
                </div>

                {/* Checkbox for terms - only show for Sign up */}
                {currState === "Sign up" && (
                    <div className="flex items-center gap-2 text-sm">
                        <input type="checkbox" name="terms" id="terms" className="w-4 h-4" required />
                        <label htmlFor="terms" className="text-gray-300">
                            I agree to the{" "}
                            <span className="text-violet-400 hover:text-violet-300 underline cursor-pointer">
                                Terms of Service
                            </span>{" "}
                            and{" "}
                            <span className="text-violet-400 hover:text-violet-300 underline cursor-pointer">
                                Privacy Policy
                            </span>
                        </label>
                    </div>
                )}
            </form>
        </div>
    )
}

export default LoginPage;