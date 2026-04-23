const express = require("express");
const {
  createItem,
  searchItems,
  resolveItem,
  getItems,
  getItemById,
  getUserItems,
  updateItem,
  deleteItem,
} = require("../controllers/itemController");
const { protect } = require("../middleware/auth");
const upload = require("../middleware/upload");

const router = express.Router();

// Public routes
router.get("/", getItems);
router.get("/search", searchItems);

// Protected routes (Specific routes must come before parameterized routes like /:id)
router.get("/my-items", protect, getUserItems);
router.post("/", protect, upload.single("image"), createItem);
router.patch("/:id/resolve", protect, resolveItem);

// Protected parameterized routes
router.put("/:id", protect, upload.single("image"), updateItem);
router.delete("/:id", protect, deleteItem);

// Public parameterized route (Must come last)
router.get("/:id", getItemById);

module.exports = router;
