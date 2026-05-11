import express from "express";
import cors from "cors";
import "dotenv/config";
import moviesRouter from "./routes/movies.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/movies", moviesRouter);

app.listen(3001, () => {
  console.log("BFF працює на http://localhost:3001");
});
