import express from "express";
import fs from "node:fs";
import path from "node:path";
import morgan from "morgan";
import * as rfs from "rotating-file-stream";

import { notFound } from "./middlewares/notFound";
import { errorHandler } from "./middlewares/error";
import healthRouter from "./routes/health.route";
import infoRouter from "./routes/info.route";
import versionRouter from "./routes/version.route";


const logDir = path.resolve("logs");
fs.mkdirSync(logDir, { recursive: true });

const accessLogStream = rfs.createStream('access.log', {
  interval: '1d',
  path: logDir
})

export function createApp() {
  const app = express();
  
  app.use(express.json());
  app.use(morgan("combined", { stream: accessLogStream }))
  
  app.get("/", (_req, res) => {
    res.status(200).json({ 
      message: "Hello from self-hosted Express" 
    });
  });
  
  app.use("/health", healthRouter);
  app.use("/info", infoRouter);
  app.use("/version", versionRouter);
  
  app.use(notFound);
  app.use(errorHandler);
  
  return app;
}

