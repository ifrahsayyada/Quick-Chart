import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../lib/utils.js";
import cloudinary from "../lib/cloudinary.js";
import { setUsers } from "../middlewares/auth.js";

// Simple in-memory storage for testing (replace with actual database)
let users = [];
let nextId = 1;

// Share users array with auth middleware
setUsers(users);

//sign up function as a new user
export const signUp = async (req, res) => {
    const { fullName, email, password, bio } = req.body;

    try {
        if (!fullName || !email || !password) {
            return res.json({ success: false, msg: "All fields are required" });
        }
        
        // Check if user already exists
        const existingUser = users.find(user => user.email === email);
        if (existingUser) {
            return res.json({ success: false, msg: "User already exists" });
        }
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        const newUser = {
            _id: nextId.toString(),
            fullName,
            email,
            password: hashedPassword,
            bio: bio || "",
            profilePic: "",
            createdAt: new Date(),
            updatedAt: new Date()
        };
        
        users.push(newUser);
        nextId++;
        
        // Update auth middleware with new users array
        setUsers(users);
        
        const token = generateToken(newUser._id);
        res.json({ success: true, userData: newUser, token, message: "Account created successfully" });

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}
//controller to log in a user
export const logIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userData = users.find(user => user.email === email);
        if (!userData) {
            return res.json({ success: false, message: "Invalid credentials" });
        }
        const isPasswordValid = await bcrypt.compare(password, userData.password);
        if (!isPasswordValid) {
            return res.json({ success: false, message: "Invalid credentials" });
        }
        const token = generateToken(userData._id);
        res.json({ success: true, userData, token, message: "Logged in successfully" });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}
//controller to check if user is authenticated or not
export const checkAuth = async (req, res) => {
    res.json({ success: true, user: req.user });
}


//controller to update user profile
export const updateProfile = async (req, res) => {
    try {
        const { fullName, profilePic, bio } = req.body;
        const userId = req.user._id;
        
        const userIndex = users.findIndex(user => user._id === userId);
        if (userIndex === -1) {
            return res.json({ success: false, message: "User not found" });
        }

        // Update user data
        users[userIndex] = {
            ...users[userIndex],
            fullName: fullName || users[userIndex].fullName,
            profilePic: profilePic || users[userIndex].profilePic,
            bio: bio || users[userIndex].bio,
            updatedAt: new Date()
        };

        // Update auth middleware with updated users array
        setUsers(users);

        res.json({ success: true, user: users[userIndex], message: "Profile updated successfully" });

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}