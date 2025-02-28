const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({
  resId: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  image: { type: String, required: true },
  rating: { type: Number, required: true },
  cuisine: { type: [String], required: true },
  address: { type: String, required: true },
});

module.exports = mongoose.model("Restaurant", restaurantSchema);
