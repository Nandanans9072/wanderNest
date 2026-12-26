const bookingController = require("../controllers/bookingController");

async function bookingRoutes(fastify) {

  fastify.get("/test", async (request, reply) => {
    return { message: "Booking routes working" };
  });

  fastify.post("/bookings", bookingController.createBooking);

  fastify.get("/bookings/:user_id", bookingController.getUserBookings);
}

module.exports = bookingRoutes;