import jwt from "jsonwebtoken";

// Simple in-memory storage for testing (should match the one in userController)
let users = [];

// Function to set users array (called from userController)
export const setUsers = (usersArray) => {
    users = usersArray;
};

//middleware to protect routes
export const protectRoute = async (req, res, next) => {
    try {
        const token = req.headers.token;
        if (!token) {
            return res.json({ success: false, message: "No token provided" });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = users.find(u => u._id === decoded.userId);
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }
        // Remove password from user object
        const { password, ...userWithoutPassword } = user;
        req.user = userWithoutPassword;
        next();
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}