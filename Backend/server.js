
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const errorhandlingmiddleware = require("./middleware/errorhandlingmiddleware");

const connectDB = require("./config/db");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/users", authRoutes);
connectDB();
app.get("/", (req, res) => {
    res.send("Mushroom Retail Backend is Running");});
app.use(errorhandlingmiddleware);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);});
    