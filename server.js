import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import cors from "cors";
import testRouter from "./routes/testRouter.js";
import userRouter from "./routes/userRouter.js";
import todoRouter from "./routes/todoRoutes.js";

import connectDB from "./config/db.js";

//config dotenv
dotenv.config();

//DB connection
connectDB();

//rest objects
const app = express();

//middleware
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

//routes
app.use("/api/v1/user", userRouter);
app.use("/api/v1/todo", todoRouter);
app.use("/api/v1/test", testRouter);


const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
