import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Create user and set total balance
export const createUser = async (req, res) => {
  try {
    const { name, totalBalance } = req.body;
    const user = await prisma.user.create({
      data: { 
        name: name.trim(), 
        totalBalance: parseFloat(totalBalance) || 0 
      },
    });
    res.status(201).json(user);
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ message: "Error creating user" });
  }
};

// Get all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        totalBalance: true,
      },
      orderBy: { id: 'asc' },
    });
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Error fetching users" });
  }
};

// Get user by ID
export const getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
      select: {
        id: true,
        name: true,
        totalBalance: true,
      },
    });
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    res.json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Error fetching user" });
  }
};

// Get total balance
export const getUserBalance = async (req, res) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
      select: { totalBalance: true },
    });
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    res.json(user);
  } catch (error) {
    console.error("Error fetching user balance:", error);
    res.status(500).json({ message: "Error fetching user balance" });
  }
};

// Update user
export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, totalBalance } = req.body;
  
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
    });
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const updatedUser = await prisma.user.update({
      where: { id: parseInt(id) },
      data: {
        name: name ? name.trim() : user.name,
        totalBalance: totalBalance !== undefined ? parseFloat(totalBalance) : user.totalBalance,
      },
    });
    
    res.json(updatedUser);
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ message: "Error updating user" });
  }
};

// Delete user
export const deleteUser = async (req, res) => {
  const { id } = req.params;
  
  try {
    await prisma.user.delete({
      where: { id: parseInt(id) },
    });
    
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Error deleting user" });
  }
};

// Update balance (used internally)
export const updateUserBalance = async (userId, amount, type) => {
  try {
    const user = await prisma.user.findUnique({ 
      where: { id: parseInt(userId) } 
    });
    
    if (!user) {
      console.error(`User not found: ${userId}`);
      return;
    }
    
    const newBalance =
      type === "expense"
        ? user.totalBalance - parseFloat(amount)
        : user.totalBalance + parseFloat(amount);
        
    await prisma.user.update({
      where: { id: parseInt(userId) },
      data: { totalBalance: newBalance },
    });
  } catch (error) {
    console.error("Error updating user balance:", error);
  }
};