import { Router } from "express";
import fs from "node:fs";
import path from "node:path";

const router = Router();

const pkgPath = path.resolve(process.cwd(), "package.json");
const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));

router.get("/", (_req, res) => {
  res.status(200).json({
    name: pkg.name,
    version: pkg.version,
  });
});

export default router;