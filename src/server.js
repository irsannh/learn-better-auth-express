import express from "express";
import cors from "cors";
import "dotenv/config";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./auth.js";
import { router } from "./routes.js";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);

app.use("/api/auth", toNodeHandler(auth));
app.use("/api", router);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Hello, World!",
  });
});

app.listen(PORT, () => {
  console.log("Server running on http://localhost:8000");
});
