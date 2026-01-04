import { Router } from "express";
import { platform } from "node:process";

const router = Router();

router.get("/", (_req, res) => {
  const { rss, heapUsed } = process.memoryUsage();
  
  res.status(200).json({
    pid: process.pid,
    node: process.version,
    platform: process.platform,
    memory: {
      rss,
      heapUsed,
    }
  });
});

export default router;