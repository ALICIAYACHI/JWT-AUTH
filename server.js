import express from "express";
import cors from "cors";
import db from "./app/models/index.js";
import authRoutes from "./app/routes/auth.routes.js";
import userRoutes from "./app/routes/user.routes.js";

const app = express();

// Configurar CORS
const corsOptions = {
  origin: "http://localhost:3000",
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Parser para JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sincronizar base de datos
db.sequelize.sync({ force: false })
  .then(() => {
    console.log("✅ Base de datos sincronizada.");
  })
  .catch((err) => {
    console.error("❌ Error al sincronizar DB:", err.message);
  });

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/test", userRoutes);

// Ruta raíz
app.get("/", (req, res) => {
  res.json({ message: "JWT Auth API funcionando." });
});

// Puerto
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});