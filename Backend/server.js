require("dotenv").config();
const Fastify = require("fastify");
const cors = require("@fastify/cors");

const sequelize = require("./config/dbconnection");

const authRoutes = require("./routes/authRoutes");
const packageRoutes = require("./routes/packageRoutes");
const bookingRoutes = require("./routes/bookingRoutes"); // ✅ Import

// Import models to register them with Sequelize
require("./models/Package");
require("./models/User");
require("./models/Booking");
require("./models/associations");

const app = Fastify({
  logger: true,
});

// Enable CORS
app.register(cors, {
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true,
});

// Register Routes
app.register(authRoutes);
app.register(packageRoutes); // ✅ Register
app.register(bookingRoutes); // ✅ Register
console.log(app.printRoutes());

app.get("/", async () => {
  return {
    message: "WandrNest Backend Running",
  };
});

const start = async () => {
  try {
    await sequelize.sync({ alter: false }); // Set alter to false to prevent automatic schema changes
    console.log("✅ Database tables synced");

    await app.listen({ port: process.env.PORT || 4000 });
    console.log("🚀 Server running on port 4000");
  } catch (err) {
    console.log("❌ Startup error:");
    console.log(err);
    process.exit(1);
  }
};

start();