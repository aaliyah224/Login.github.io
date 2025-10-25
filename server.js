const express = require("express");
const authRoutes = require("./routes/auth.routes");
const cors = require("cors");

const app = express();
const port = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Lista de orígenes permitidos (CORS)
const ALLOWED_ORIGINS = [
    "http://localhost:5500",
    "http://127.0.0.1:5500"
];

// Configuración CORS
app.use(cors({
    origin: function (origin, callback) {
        if (!origin || ALLOWED_ORIGINS.includes(origin)) {
            return callback(null, true); // null = sin error, true = permitido
        }
        // Si el origen no está permitido, se rechaza la solicitud con un mensaje de error
        return callback(new Error("Not allowed by CORS: " + origin));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    optionsSuccessStatus: 200 // Algunos navegadores esperan 200 en lugar de 204
}));

// Montar rutas bajo /api
app.use("/api", authRoutes);

// Ruta de salud (opcional)
app.get("/health", (_req, res) => res.json({ ok: true }));

// Levantar servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});
