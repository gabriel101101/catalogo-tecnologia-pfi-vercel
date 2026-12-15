import "dotenv/config";
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

import path from "path";
import { fileURLToPath } from "url";

import rutasProductos from "./src/routes/products.routes.js";
import authRouter from "./src/routes/auth.routes.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuración de CORS
app.use(cors({
    origin: "*"
}));

// Lectura de JSON
app.use(bodyParser.json());

// Servir archivos del frontend
app.use(express.static(path.join(__dirname, "public")));
// Registro de solicitudes
app.use((req, res, next) => {
    console.log(`Datos recibidos: ${req.method} ${req.url}`);
    next();
});

// Ruta principal
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

/*
app.get("/", (req, res) => {
    res.status(200).json({
        message: "API de catálogo tecnológico funcionando"
    });
});*/

// Rutas de autenticación
app.use("/auth", authRouter);

// Rutas de productos
app.use("/api", rutasProductos);

// Middleware 404
app.use((req, res) => {
    res.status(404).json({
        error: "404 - Ruta no encontrada",
        mensaje: `El recurso ${req.url} no existe`
    });
});

// Puerto local
const PORT = process.env.PORT || 3000;

// Iniciar servidor local.
// En Vercel se utiliza la aplicación exportada.
if (process.env.NODE_ENV !== "production") {
    app.listen(PORT, () => {
        console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });
}

export default app;