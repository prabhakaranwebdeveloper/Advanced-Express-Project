import app from "./app";
import userRoutes from "./routes/user.routes";
import { errorHandler } from "./middlewares/error.middleware";

app.use("/api/users", userRoutes);

// error handler
app.use(errorHandler);

app.listen(5000, () => {
  console.log(" Server running on http://localhost:5000");
});