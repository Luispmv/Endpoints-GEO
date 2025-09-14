import { Router } from "express";
import { faker } from "@faker-js/faker";

const router = Router();

// Datos fake
let users = Array.from({ length: 10 }).map((_, i) => ({
  id: i + 1,
  name: faker.person.fullName(),
  username: faker.internet.username(),
  password: faker.internet.password(),
}));

// Obtener todos los usuarios
router.get("/", (req, res) => {
  res.json(users);
});

// Obtener usuario por su numero de id
router.get("/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

export default router;
