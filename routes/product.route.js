import { Router } from "express";
import ProductController from "../controllers/product.controller.js";

const product_router = Router();

product_router.get("/", ProductController.listProducts);
product_router.post("/", ProductController.createProduct);
product_router.put("/:id", ProductController.updateProduct);
product_router.delete("/:id", ProductController.deleteProduct);

export default product_router;