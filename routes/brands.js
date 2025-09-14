import { Router } from "express";
import { faker } from "@faker-js/faker";

const router = Router();

let brands = Array.from({ length: 5 }).map((_, i) => ({
  id: i + 1,
  brandName: faker.company.name(),
  description: faker.lorem.sentence(),
  active: faker.datatype.boolean(),
}));

router.get("/", (req, res) => {
  res.json(brands);
});

router.get("/:id", (req, res) => {
  const brand = brands.find(b => b.id == req.params.id);
  if (!brand) return res.status(404).json({ message: "Brand not found" });
  res.json(brand);
});

export default router;
