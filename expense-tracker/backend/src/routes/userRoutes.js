import express from "express";
import { 
  createUser, 
  getAllUsers,
  getUserById,
  getUserBalance, 
  updateUser,
  deleteUser 
} from "../controllers/userController.js";

const router = express.Router();

router.post("/", createUser);
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.get("/:id/balance", getUserBalance);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;