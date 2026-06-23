import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import adminRouter from "./routes/adminRoutes.js";
const app = express();

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();    
app.use(express.json());
app.use(cors({origin: "*" }));
app.use("/admin", adminRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});