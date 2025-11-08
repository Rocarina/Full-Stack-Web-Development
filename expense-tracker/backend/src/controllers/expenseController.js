import { PrismaClient } from "@prisma/client";
import { updateUserBalance } from "./userController.js";
import { updateCategoryBudget } from "./categoryController.js";
const prisma = new PrismaClient();

// Add a new expense and update budgets
export const createExpense = async (req, res) => {
  try {
    const { title, amount, categoryId, userId } = req.body;

    const expense = await prisma.expense.create({
      data: {
        title: title.trim(),
        amount: parseFloat(amount),
        categoryId: parseInt(categoryId),
        userId: parseInt(userId),
      },
      include: { category: true },
    });

    // Deduct from user total balance and category
    await updateUserBalance(userId, amount, "expense");
    await updateCategoryBudget(categoryId, amount);

    res.status(201).json(expense);
  } catch (error) {
    console.error("Error creating expense:", error);
    res.status(500).json({ message: "Error creating expense" });
  }
};

// Get all expenses (optionally filtered by userId)
export const getExpenses = async (req, res) => {
  try {
    const { userId } = req.query;
    
    const whereClause = userId ? { userId: parseInt(userId) } : {};
    
    const expenses = await prisma.expense.findMany({
      where: whereClause,
      include: { category: true },
      orderBy: { date: 'desc' },
    });
    res.json(expenses);
  } catch (error) {
    console.error("Error fetching expenses:", error);
    res.status(500).json({ message: "Error fetching expenses" });
  }
};

// Get expenses for a specific user
export const getUserExpenses = async (req, res) => {
  const { userId } = req.params;
  try {
    const expenses = await prisma.expense.findMany({
      where: { userId: parseInt(userId) },
      include: { category: true },
      orderBy: { date: 'desc' },
    });
    res.json(expenses);
  } catch (error) {
    console.error("Error fetching user expenses:", error);
    res.status(500).json({ message: "Error fetching expenses" });
  }
};

// Update expense
export const updateExpense = async (req, res) => {
  const { id } = req.params;
  const { title, amount, categoryId } = req.body;
  
  try {
    const expense = await prisma.expense.findUnique({
      where: { id: parseInt(id) },
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    const oldAmount = expense.amount;
    const oldCategoryId = expense.categoryId;
    const newAmount = amount ? parseFloat(amount) : oldAmount;
    const newCategoryId = categoryId ? parseInt(categoryId) : oldCategoryId;

    // Revert old changes
    await updateUserBalance(expense.userId, oldAmount, "income");
    await updateCategoryBudget(oldCategoryId, -oldAmount);

    // Apply new changes
    await updateUserBalance(expense.userId, newAmount, "expense");
    await updateCategoryBudget(newCategoryId, newAmount);

    // Update the expense
    const updatedExpense = await prisma.expense.update({
      where: { id: parseInt(id) },
      data: {
        title: title ? title.trim() : expense.title,
        amount: newAmount,
        categoryId: newCategoryId,
      },
      include: { category: true },
    });

    res.json(updatedExpense);
  } catch (error) {
    console.error("Error updating expense:", error);
    res.status(500).json({ message: "Error updating expense" });
  }
};

// Delete expense
export const deleteExpense = async (req, res) => {
  const { id } = req.params;
  
  try {
    const expense = await prisma.expense.findUnique({
      where: { id: parseInt(id) },
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    // Revert the expense from balance and category budget
    await updateUserBalance(expense.userId, expense.amount, "income");
    await updateCategoryBudget(expense.categoryId, -expense.amount);

    // Delete the expense
    await prisma.expense.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    console.error("Error deleting expense:", error);
    res.status(500).json({ message: "Error deleting expense" });
  }
};