import express from "express";
import auth from "../middleware/auth.js";
import { ProductController } from "../controllers/product.controller.js";

const router = express.Router();

// Create
router.post("/", auth, ProductController.createProduct);

router.get("/", auth, ProductController.getProducts);

// Read one
router.get("/:id", auth, ProductController.getProduct);

// Update
router.put("/:id", auth, ProductController.updateProduct);

// Delete
router.delete("/:id", auth, ProductController.deleteProduct);

export default router;
