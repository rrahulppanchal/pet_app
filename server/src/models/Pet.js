const mongoose = require("mongoose");

const petSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    species: { type: String, required: true, trim: true, index: true },
    breed: { type: String, required: true, trim: true, index: true },
    age: { type: Number, required: true, min: 0 },
    description: { type: String, default: "" },
    imageUrl: { type: String, default: "" },
    status: {
      type: String,
      enum: ["Available", "Adopted"],
      default: "Available",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Pet", petSchema);
