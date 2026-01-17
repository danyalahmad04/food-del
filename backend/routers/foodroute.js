import express from "express";
import { createFood, getAllFoods, getFoodById, updateFood, deleteFood } from "../controller/foodcontroller.js";

const router = express.Router();

// POST route to create a new food item
router.post("/", createFood);

// GET route to get all foods
router.get("/", getAllFoods);

// GET route to get a food by ID
router.get("/:id", getFoodById);

// PUT route to update a food item
router.put("/:id", updateFood);

// DELETE route to delete a food item
router.delete("/:id", deleteFood);

export default router;






