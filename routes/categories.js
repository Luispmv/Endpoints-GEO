import { Router } from "express";
import { faker } from "@faker-js/faker";

const router = Router();

let categories = Array.from({ length: 5 }).map((_, i) => ({
  id: i + 1,
  categoryName: faker.commerce.department(),
  description: faker.lorem.sentence(),
  active: faker.datatype.boolean(),
}));

router.get("/", (req, res) => {
  res.json(categories);
});

router.get("/:id", (req, res) => {
  const category = categories.find(c => c.id == req.params.id);
  if (!category) return res.status(404).json({ message: "Category not found" });
  res.json(category);
});

export default router;
