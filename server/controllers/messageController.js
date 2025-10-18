import User from "../models/User.js";
import Message from "../models/Message.js";
import cloudinary from "../lib/cloudinary.js";
import { io, userSocketMap } from "../server.js";
//get all users expect the logged in user

export const getUserForSidebar = async (req, res) => {
    try {
        const userID = req.user._id;
        const filteredUsers = await User.find({ _id: { $ne: userID } }).select("-password");
        //count number of msgs not seen from each user
        const unseenMessages = {}
        const promises = filteredUsers.map(async (user) => {
            const message = await Message.find({
                senderId: user._id, receiverId: userID, seen: false
            });
            if (message.length > 0) {
                unseenMessages[user._id] = message.length;
            }
        })
        await Promise.all(promises);

        res.json({ success: true, users: filteredUsers, unseenMessages })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}
//get messages between two users
export const getMessages = async (req, res) => {
    try {
        const { id: otherUserId } = req.params;
        const myId = req.user._id;
        
        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: otherUserId },
                { senderId: otherUserId, receiverId: myId }
            ]
        }).sort({ createdAt: 1 });

        res.json({ success: true, messages });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}
//api to mark messages as seen 
export const marksMessagesAsSeen = async (req, res) => {
    try {
        const { id } = req.params;
        await Message.findByIdAndUpdate(id, { seen: true });
        res.json({ success: true });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: "Internal server error" });
    }
};
//send msg to user
export const sendMessage = async (req, res) => {
    try {
        const { text, image } = req.body;
        const receiverId = req.params.id;
        const senderId = req.user._id;
        let imageUrl;
        if (image) {
            const uploadResponse = await cloudinary.uploader.upload(image)
            imageUrl = uploadResponse.secure_url;
        }
        const newMessage = await Message.create({
            text,
            image: imageUrl,
            senderId,
            receiverId
        });

        //emit socket event to receiver if online
        const receiverSocketId = userSocketMap[receiverId];
        if (receiverSocketId) {
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }
        res.json({ success: true, message: newMessage });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: "Internal server error" });
    }
}