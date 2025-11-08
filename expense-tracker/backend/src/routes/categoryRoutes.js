import express from "express";
import {
  createCategory,
  getUserCategories,
  updateCategory,
  deleteCategory,
} from "../controllers/categoryController.js";

const router = express.Router();

router.post("/", createCategory);
router.get("/:userId", getUserCategories);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);

export default router;