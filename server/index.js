// Load environment variables from .env file before any other code runs
// This makes process.env available with values from the .env configuration file
require("dotenv").config();

// Import Express for building the API server and CORS for cross-origin resource sharing
// Express handles HTTP requests/responses, CORS allows frontend from different origins to access this API
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

// Create the Express application instance
// This is the main app object that we will configure with routes and middleware
const app = express();

// Add CORS middleware to allow cross-origin requests
// This enables the API to be accessed from frontend applications running on different domains/ports
app.use(cors());

// Add JSON parsing middleware to handle request bodies in JSON format
// This allows the server to read and parse JSON data sent in request bodies
app.use(express.json());

// Health check endpoint to verify the server is running and responsive
// Returns current server status and timestamp for monitoring and load balancer health checks
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date() });
});

// Determine which port to listen on, using environment variable or default to 5000
// Process.env.PORT allows deployment platforms to specify the port, defaulting to 5000 for local development
const PORT = process.env.PORT || 5000;

// Connect to MongoDB, then start the server once the database connection is established
// This ensures the API is only available after successfully connecting to the database
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});