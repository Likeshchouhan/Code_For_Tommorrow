import express from 'express';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { createCategory, updateCategory, deleteCategory, getCategories, getCategoryById } from '../controllers/categoryController.js';


const router = express.Router();

router.use("/create-category", authMiddleware, createCategory);
router.get("/get-categories", authMiddleware, getCategories);
router.get("/category/:id", authMiddleware, getCategoryById);
router.delete("/category/:id", authMiddleware, deleteCategory);
router.put("/category/:id", authMiddleware, updateCategory);

export default router;
