import mongoose from "mongoose";
//CONNECTIGN MONGODB DATABASE
export const connectDB = async () => {
    try {
        mongoose.connection.on("connected", () => console.log("Database connected"));
        await mongoose.connect(`${process.env.MONGODB_URI}/chat-app`);

    } catch (error) {
        console.log("MongoDB connection error:", error);
    }
};
