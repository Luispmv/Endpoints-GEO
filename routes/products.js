import { Router } from "express";
import { faker } from "@faker-js/faker";

const router = Router();

let products = Array.from({ length: 20 }).map((_, i) => ({
  id: i + 1,
  image: faker.image.url(),
  productName: faker.commerce.productName(),
  description: faker.commerce.productDescription(),
  price: parseFloat(faker.commerce.price()),
  stock: faker.number.int({ min: 0, max: 100 }),
  categoryId: faker.number.int({ min: 1, max: 5 }),
  brandId: faker.number.int({ min: 1, max: 5 }),
}));

// Obtener todos
router.get("/", (req, res) => {
  res.json(products);
});

// Obtener por id
router.get("/:id", (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// Obtener por categoría
router.get("/category/:categoryId", (req, res) => {
  const filtered = products.filter(p => p.categoryId == req.params.categoryId);
  res.json(filtered);
});

// Obtener por marca
router.get("/brand/:brandId", (req, res) => {
  const filtered = products.filter(p => p.brandId == req.params.brandId);
  res.json(filtered);
});

export default router;
