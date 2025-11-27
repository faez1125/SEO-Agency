import express from "express";
const router = express.Router();
import {
  Addmessages,
  getALLmessages,
} from "../controllers/contactControllers.js";

router.post("/messages", Addmessages);
router.get("/messages", getALLmessages);

export default router;
