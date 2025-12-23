import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import db from "./config/db.js";
const app = express();
import authRouter from "./routes/authRoutes.js";
import adminRouter from "./routes/adminRoutes.js";
import userRouter from "./routes/userRouter.js";

// cookie parser index.js il configure cheyyanam
import cookieParser from "cookie-parser";
import User from "./models/User.js";

const PORT = process.env.PORT;

app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);
app.use(cookieParser());
db();

app.use("/auth", authRouter);
app.use("/admin", adminRouter);
app.use("/user", userRouter);

app.get("/", (req, res) => {
  res.send("backend connected");
});

const seedAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({
      email: "admin@gmail.com",
    });
    if (!existingAdmin) {
      const admin = new User({
        name: "admin",
        email: "admin@gmail.com",
        role: "admin",
        status: "approved",
        password:
          "$2b$10$WsnJD3VfsCq4LXYHeCGOZOr0THZ8PZJZVL5HF6nWLxny4nodrFGO6",
      });
      await admin.save();
      console.log("Admin created succesfully");
    } else {
      console.log("ℹ️ Admin account already exists.");
    }
  } catch (error) {
    console.error("error seeding Admin", error.message);
  }
};

app.listen(PORT, () => {
  console.log(`backend connected on PORT ${PORT}`);
  seedAdmin();
});
