import express from 'express';
import "dotenv/config";
import cors from 'cors';
import http from 'http';
import { connectDB } from './lib/db.js';
import userRouter from './routes/userRoutes.js';
import messageRouter from './routes/messageRoutes.js';
import { Server } from 'socket.io';



//create express app and Http server
const app = express();
const server = http.createServer(app);


//socket.io setup
export const io = new Server(server, {
    cors: {
        origin: ["http://localhost:3000", "http://localhost:5173"],
        methods: ["GET", "POST"],
        credentials: true
    }
});
export const userSocketMap = {};
//socket.io connection setup
io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId;
    console.log("New client connected: ", userId);
    userSocketMap[userId] = socket.id;

    if (userId) userSocketMap[userId] = socket.id;
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
    socket.on("disconnect", () => {
        console.log("Client disconnected: ", userId);
        delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap));
    });
});

//middlewares server

app.use(express.json({ limit: "4mb" }));
app.use(cors());


//route setup
app.use("/api/status", (req, res) => res.send("Server is running"));
app.use("/api/auth", userRouter);
app.use("/api/messages", messageRouter);
//connect database (disabled for testing with in-memory storage)
// connectDB();


const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log("Server started on port: " + PORT));
