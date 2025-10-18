import express from "express";
import { getMessages, getUserForSidebar, marksMessagesAsSeen, sendMessage } from "../controllers/messageController.js";
import { protectRoute } from "../middlewares/auth.js";

const messageRouter = express.Router();

messageRouter.get("/users", protectRoute, getUserForSidebar);
messageRouter.get("/:id", protectRoute, getMessages);
messageRouter.put("/mark-seen/:id", protectRoute, marksMessagesAsSeen);
messageRouter.post("/send/:id", protectRoute, sendMessage);

export default messageRouter;