import express from "express";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "./auth.js";

export const router = express.Router();

router.get("/me", async (req, res) => {
  const result = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });

  if (!result || !result.session) {
    return res.status(401).json({
      message: "Not Authenticated",
    });
  }

  const out = result.session;
  res.json({
    user: out,
  });
});
