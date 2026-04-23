const Item = require("../models/Item");
const path = require("path");

// Create item
exports.createItem = async (req, res) => {
  try {
    const { title, description, category, type, incidentDate } = req.body;
    const userId = req.user.id;

    // Validation
    if (!title || !category || !type || !incidentDate) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Please provide title, category, type, and date",
        });
    }

    const itemData = {
      userId,
      title,
      description,
      category,
      type,
      incidentDate,
    };

    // Add image path if file was uploaded
    if (req.file) {
      itemData.imagePath = `/uploads/${req.file.filename}`;
    }

    const item = await Item.create(itemData);

    res.status(201).json({
      success: true,
      message: "Item created successfully",
      item,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Search items
exports.searchItems = async (req, res) => {
  try {
    const { keyword, category, type } = req.query;
    let query = {};

    // Keyword search - regex on title and description
    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ];
    }

    // Filter by category
    if (category) {
      query.category = category;
    }

    // Filter by type
    if (type) {
      query.type = type;
    }

    // Only show active items in search
    query.status = "Active";

    const items = await Item.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      items,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Resolve item (toggle status)
exports.resolveItem = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Find item
    const item = await Item.findById(id);

    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });
    }

    // Check if user is the one who created the report
    const posterId = item.userId._id ? item.userId._id.toString() : item.userId.toString();
    if (posterId !== userId) {
      return res
        .status(403)
        .json({
          success: false,
          message: "Not authorized to resolve this item",
        });
    }

    // Toggle status
    item.status = item.status === "Active" ? "Resolved" : "Active";
    await item.save();

    res.status(200).json({
      success: true,
      message: `Item status updated to ${item.status}`,
      item,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all items
exports.getItems = async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      items,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get item by ID
exports.getItemById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Item.findById(id);

    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });
    }

    res.status(200).json({
      success: true,
      item,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get user's items
exports.getUserItems = async (req, res) => {
  try {
    const userId = req.user.id;
    const items = await Item.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      items,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update item
exports.updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const { title, description, category, type, incidentDate } = req.body;

    const item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    const posterId = item.userId._id ? item.userId._id.toString() : item.userId.toString();
    if (posterId !== userId) {
      return res.status(403).json({ success: false, message: "Not authorized to update this item" });
    }

    if (title) item.title = title;
    if (description !== undefined) item.description = description;
    if (category) item.category = category;
    if (type) item.type = type;
    if (incidentDate) item.incidentDate = incidentDate;

    if (req.file) {
      item.imagePath = `/uploads/${req.file.filename}`;
    }

    await item.save();

    res.status(200).json({ success: true, message: "Item updated successfully", item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete item
exports.deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const item = await Item.findById(id);

    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    const posterId = item.userId._id ? item.userId._id.toString() : item.userId.toString();
    if (posterId !== userId) {
      return res.status(403).json({ success: false, message: "Not authorized to delete this item" });
    }

    await item.deleteOne();

    res.status(200).json({ success: true, message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
