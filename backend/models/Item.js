const mongoose = require("mongoose");

const generateTrackingId = () => {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let trackingId = "TRK-";
  for (let i = 0; i < 4; i++) {
    trackingId += characters.charAt(
      Math.floor(Math.random() * characters.length),
    );
  }
  return trackingId;
};

const itemSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
    type: {
      type: String,
      enum: ["Lost", "Found"],
      required: [true, "Please specify if item is Lost or Found"],
    },
    title: {
      type: String,
      required: [true, "Please provide an item title"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    category: {
      type: String,
      enum: [
        "Electronics",
        "Documents",
        "Keys",
        "Clothing",
        "Accessories",
        "Books",
        "Other",
      ],
      required: [true, "Please select a category"],
    },
    incidentDate: {
      type: Date,
      required: [true, "Please provide the date when this item was lost or found"],
    },
    imagePath: {
      type: String,
    },
    trackingId: {
      type: String,
      unique: true,
      default: generateTrackingId,
    },
    status: {
      type: String,
      enum: ["Active", "Resolved"],
      default: "Active",
    },
  },
  { timestamps: true },
);

// Populate userId when fetching
itemSchema.pre(/^find/, function () {
  this.populate({
    path: "userId",
    select: "name email phone",
  });
});

module.exports = mongoose.model("Item", itemSchema);
