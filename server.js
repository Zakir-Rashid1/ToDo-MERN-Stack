import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import cors from "cors";
import testRouter from "./routes/testRouter.js";
import userRouter from "./routes/userRouter.js";
import todoRouter from "./routes/todoRoutes.js";

import connectDB from "./congfig/db.js";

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


const PORT = process.env.PORT;
app.listen(PORT, (req, res) => {
  console.log(`Server listing on port ${PORT}`);
});
