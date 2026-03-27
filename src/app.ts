import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import morgan from "morgan";

const app = express();

// security
app.use(helmet());

// cors
app.use(cors({ origin: "*" }));

// rate limit
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  })
);

// logger
app.use(morgan("dev"));

// body parser
app.use(express.json());

export default app;