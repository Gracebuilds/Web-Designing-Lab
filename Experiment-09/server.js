
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const authRoutes = require("./routes/auth");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Test route
// Home route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(process.env.PORT || 5000, () => {
            console.log(
                `Server running on http://localhost:${process.env.PORT || 5000}`
            );
        });
    })
    .catch((error) => {
    console.error("MongoDB Connection Failed!");
    console.error("Error:", error.name);
    console.error("Message:", error.message);

    if (error.reason?.servers) {
        for (const [address, server] of error.reason.servers) {
            console.error("Server:", address);
            console.error(
                "Cause:",
                server.error?.message || "No detailed cause available"
            );
        }
    }
});
