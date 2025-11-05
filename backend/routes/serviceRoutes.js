import express from 'express';
import { createService, getServices, getServiceById, deleteService, updateService } from '../controllers/serviceController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post("/create-service", authMiddleware, createService);
router.get("/get-services", authMiddleware, getServices);
router.get("/service/:id", authMiddleware, getServiceById);
router.delete("/service/:id", authMiddleware, deleteService);
router.put("/service/:id", authMiddleware, updateService);


export default router;