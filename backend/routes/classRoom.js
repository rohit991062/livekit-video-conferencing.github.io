import express from "express";
import { createRoomController, joinRoomController, endRoomController } from "../controller/livekitController.js";

const router = express.Router();

router.post("/create", createRoomController);
router.post("/join", joinRoomController);
router.post("/end", endRoomController); // ✅ new endpoint

export default router;
