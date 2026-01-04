import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  const timestamp = new Date();
  const uptime = Math.floor(process.uptime())
  
  res.status(200).json({
    status: "ok",
    uptime,
    timestamp,
  });
});

export default router;