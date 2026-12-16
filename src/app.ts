
import express from "express";
import "./lib/db/connect";
import { globalErrorHandler } from "./lib/errors/global.error";
import { appRouter } from "./routes.js";
import cookieParser from 'cookie-parser';
import { setupGraphql } from "./graphql";



export const createApp = () => {
  const app = express();
  app.use(express.json());
  app.use(cookieParser())
  app.use("/contactHub/api", appRouter);


  setupGraphql(app);
  app.use(globalErrorHandler);

  return app;
};
