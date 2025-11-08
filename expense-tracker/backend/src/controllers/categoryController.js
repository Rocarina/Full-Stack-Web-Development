import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Create a budget category
export const createCategory = async (req, res) => {
  try {
    const { name, plannedBudget, userId } = req.body;

    // Check if category with same name already exists for this user
    const existingCategory = await prisma.category.findFirst({
      where: {
        name: name.trim(),
        userId: parseInt(userId),
      },
    });

    if (existingCategory) {
      return res.status(400).json({ 
        message: `Category "${name}" already exists. Please use a different name.` 
      });
    }

    const category = await prisma.category.create({
      data: {
        name: name.trim(),
        plannedBudget: parseFloat(plannedBudget),
        remainingBudget: parseFloat(plannedBudget),
        userId: parseInt(userId),
      },
    });
    
    res.status(201).json(category);
  } catch (error) {
    console.error("Error creating category:", error);
    res.status(500).json({ message: "Error creating category" });
  }
};

// Get all categories for a user
export const getUserCategories = async (req, res) => {
  const { userId } = req.params;
  try {
    const categories = await prisma.category.findMany({
      where: { userId: parseInt(userId) },
      orderBy: { id: 'asc' },
    });
    res.json(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ message: "Error fetching categories" });
  }
};

// Update category
export const updateCategory = async (req, res) => {
  const { id } = req.params;
  const { name, plannedBudget } = req.body;
  
  try {
    const category = await prisma.category.findUnique({
      where: { id: parseInt(id) },
    });
    
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    // Check if new name conflicts with existing category (excluding current category)
    if (name && name.trim() !== category.name) {
      const existingCategory = await prisma.category.findFirst({
        where: {
          name: name.trim(),
          userId: category.userId,
          NOT: { id: parseInt(id) },
        },
      });

      if (existingCategory) {
        return res.status(400).json({ 
          message: `Category "${name}" already exists. Please use a different name.` 
        });
      }
    }

    // Calculate the difference to adjust remainingBudget
    const newPlannedBudget = plannedBudget ? parseFloat(plannedBudget) : category.plannedBudget;
    const budgetDifference = newPlannedBudget - category.plannedBudget;
    const newRemainingBudget = category.remainingBudget + budgetDifference;

    const updatedCategory = await prisma.category.update({
      where: { id: parseInt(id) },
      data: {
        name: name ? name.trim() : category.name,
        plannedBudget: newPlannedBudget,
        remainingBudget: newRemainingBudget,
      },
    });
    
    res.json(updatedCategory);
  } catch (error) {
    console.error("Error updating category:", error);
    res.status(500).json({ message: "Error updating category" });
  }
};

// Delete category
export const deleteCategory = async (req, res) => {
  const { id } = req.params;
  
  try {
    // Check if category has expenses
    const expenses = await prisma.expense.findMany({
      where: { categoryId: parseInt(id) },
    });

    if (expenses.length > 0) {
      return res.status(400).json({ 
        message: "Cannot delete category with existing expenses. Delete expenses first." 
      });
    }

    await prisma.category.delete({
      where: { id: parseInt(id) },
    });
    
    res.json({ message: "Category deleted successfully" });
  } catch (error) {
    console.error("Error deleting category:", error);
    res.status(500).json({ message: "Error deleting category" });
  }
};

// Update category remaining budget (internal use)
export const updateCategoryBudget = async (categoryId, amount) => {
  try {
    const category = await prisma.category.findUnique({
      where: { id: parseInt(categoryId) },
    });
    
    if (!category) return;
    
    await prisma.category.update({
      where: { id: parseInt(categoryId) },
      data: { 
        remainingBudget: category.remainingBudget - parseFloat(amount) 
      },
    });
  } catch (error) {
    console.error("Error updating category budget:", error);
  }
};