import {
  getAllProducts,
  createProduct as repoCreate,
  updateProduct as repoUpdate,
  deleteProduct as repoDelete,
} from "../repositories/product.repository.js";

class ProductController {
  async listProducts(req, res) {
    const products = await getAllProducts();
    res.json(products);
  }

  async createProduct(req, res) {
    const { nombre, precio, stock } = req.body;
    if (nombre == null || precio == null || stock == null) {
      return res.status(400).json({ message: "Campos requeridos: nombre, precio, stock" });
    }
    const created = await repoCreate({ nombre, precio, stock });
    res.status(201).json(created);
  }

  async updateProduct(req, res) {
    const updated = await repoUpdate(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: "Producto no encontrado" });
    res.json(updated);
  }

  async deleteProduct(req, res) {
    const deleted = await repoDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Producto no encontrado" });
    res.json({ message: "Producto eliminado correctamente" });
  }
}


export default new ProductController();