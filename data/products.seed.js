import mongoose from "mongoose";
import connectToMongoDB from "../services/database.config.js";
import Product from "../models/ProductModel.js";

const celulares = [
  { nombre: "iPhone 15 Pro",          precio: 1499, stock: 12 },
  { nombre: "Samsung Galaxy S24 Ultra",precio: 1399, stock: 8  },
  { nombre: "Google Pixel 8 Pro",     precio: 1099, stock: 10 },
  { nombre: "Xiaomi 14 Pro",          precio: 899,  stock: 15 },
  { nombre: "Motorola Edge 40",       precio: 699,  stock: 20 }
];

async function seedProducts() {
  try {
    await connectToMongoDB();
    await Product.deleteMany();
    await Product.insertMany(celulares);
    console.log("✅ Dataset de celulares insertado");
  } catch (err) {
    console.error("❌ Error al insertar dataset:", err?.message || err);
  } finally {
    await mongoose.connection.close();
  }
}

seedProducts();