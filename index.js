import express from "express";
import usersRoutes from "./routes/users.js";
import categoriesRoutes from "./routes/categories.js";
import brandsRoutes from "./routes/brands.js";
import productsRoutes from "./routes/products.js";

const app = express();
const PORT = 3000;

app.use(express.json());

// Rutas
app.use("/users", usersRoutes);
app.use("/categories", categoriesRoutes);
app.use("/brands", brandsRoutes);
app.use("/products", productsRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
