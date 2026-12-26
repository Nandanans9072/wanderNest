const packageController = require("../controllers/packageController");

async function packageRoutes(fastify) {
  fastify.get("/packages", packageController.getPackages);
  fastify.post("/packages", packageController.addPackage);
  fastify.put("/packages/:id", packageController.updatePackage);
  fastify.delete("/packages/:id", packageController.deletePackage);
}

module.exports = packageRoutes;