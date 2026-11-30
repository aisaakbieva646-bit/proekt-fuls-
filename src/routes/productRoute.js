import { Router } from "express";
import ProductControllers from "../controllers/productControllers.js";

const router = Router();

router.post("/create", ProductControllers.CreateProduct);
router.get("/", ProductControllers.getAllProducts);
router.put("/:id", ProductControllers.updateProduct);
router.delete("/:id", ProductControllers.deleteProduct);

export default router;
