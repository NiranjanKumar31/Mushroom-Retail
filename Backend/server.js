
require("dotenv").config(); // Must be first

const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const errorhandlingmiddleware = require("./middleware/errorhandlingmiddleware");
const connectDB = require("./config/db");

const app = express();
const allowedorigins = [
    "http://localhost:5173",
    "https://mushroom-retail.vercel.app"
];

app.use(cors({
    origin: allowedorigins
}));
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/users", authRoutes);

connectDB();

app.get("/", (req, res) => {
    res.send("Mushroom Retail Backend is Running");
});

app.use(errorhandlingmiddleware);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
