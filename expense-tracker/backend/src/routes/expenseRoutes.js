import express from "express";
import { 
  createExpense, 
  getExpenses,
  getUserExpenses, 
  updateExpense, 
  deleteExpense 
} from "../controllers/expenseController.js";

const router = express.Router();

router.post("/", createExpense);
router.get("/", getExpenses);
router.get("/user/:userId", getUserExpenses);
router.put("/:id", updateExpense);
router.delete("/:id", deleteExpense);

export default router;