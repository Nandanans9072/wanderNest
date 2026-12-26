const authController = require("../controllers/authController");

async function authRoutes(fastify) {
  fastify.post("/signup", authController.signup);
  fastify.post("/login", authController.login);

  // Users
  fastify.get("/users", authController.getUsers);
  fastify.delete("/users/:id", authController.deleteUser);
  fastify.patch("/users/:id/status", authController.toggleUserStatus);
}

module.exports = authRoutes;