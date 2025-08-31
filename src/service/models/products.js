import mongoose from "mongoose";

// Define nombre exacto de la colección que ves en MongoDB Compass
const collectionName = "Cars";

// Reutilizables
const StringUnicoRequerido = {
  type: String,
  unique: true,
  required: true,
};

const StringRequerido = {
  type: String,
  required: true,
};

// Schema
const productSchema = new mongoose.Schema({
  title: StringRequerido,
  description: StringRequerido,
  price: Number,
  thumbnail: String,
  code: StringUnicoRequerido,
  stock: Number,
  status: Boolean,
  category: StringRequerido,
});

// Modelo
const productModel = mongoose.model("Product", productSchema, "Cars");

export default productModel;
