import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { middleware } from "./error/error.js";

import dbconnection from "./database/db.js";
import reservationRouter from "./routes/resevationRoute.js";

dotenv.config({ path: "./config/config.env" });

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

dbconnection();

app.use("/api/v1/reservation", reservationRouter);

app.use(middleware);

export default app;