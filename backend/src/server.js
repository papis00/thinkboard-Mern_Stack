import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import ratelimiter from "./middleware/rateLimiter.js";

import cors from "cors"

dotenv.config();

console.log(process.env.MONGO_URI);
const PORT = process.env.PORT || 5001;

const app = express();

// connected to our database
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("server started on port:", PORT);
  });
});

// middleware
app.use(cors({
  origin: "http://localhost:5173",
}))
app.use(express.json()); // this middleware wil parse JSON bodies: req.body
app.use(ratelimiter);


// our simple custom middleware
// app.use((req, res, next) => {
//     console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//     next()
// })
app.use("/api/notes", notesRoutes);

// mongodb+srv://kiruazoldik221_db_user:Met4tM0VPoug2zYK@cluster0.k6rubi0.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
