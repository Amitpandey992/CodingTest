import express from "express";
import cors from "cors";
import { dbConnection } from "./models/index.js";
import authRoutes from "./routes/auth.route.js";
import productsRoutes from "./routes/products.route.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", productsRoutes);

app.get("/api/health", (req, res) => {
    res.json({ ok: true });
});

const PORT = process.env.PORT || 5000;

async function start() {
    try {
        dbConnection();

        app.listen(PORT, () =>
            console.log(`Server running on http://localhost:${PORT}`)
        );
    } catch (err) {
        console.error("Failed to start server", err);
        process.exit(1);
    }
}

start();
