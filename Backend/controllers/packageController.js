const Package = require("../models/Package");

const splitList = (value) =>
  typeof value === "string"
    ? value.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

const normalizePackagePayload = (body) => ({
  name: body.name,
  category: body.category,
  duration: Number(body.duration || 0),
  nights: Number(body.nights || 0),
  destinations: body.destinations || "",
  activities: Number(body.activities || 0),
  meals: body.meals ? 1 : 0,
  airport_pickup: body.airport_pickup ? 1 : 0,
  original_price: Number(body.original_price || 0),
  discount: Number(body.discount || 0),
  coupon_code: body.coupon_code || "",
  rating: Number(body.rating || 0),
  highlights: Array.isArray(body.highlights)
    ? body.highlights.join(",")
    : (body.highlights || ""),
  image: body.image || "",
});

const formatPackage = (pkg) => ({
  ...pkg.toJSON(),
  highlights: splitList(pkg.highlights),
});

const getPackages = async (request, reply) => {
  try {
    const packages = await Package.findAll({
      order: [["id", "DESC"]],
    });

    return reply.send({
      success: true,
      packages: packages.map(formatPackage),
    });
  } catch (error) {
    console.log(error);
    return reply.status(500).send({
      success: false,
      message: "Server Error",
    });
  }
};

const addPackage = async (request, reply) => {
  try {
    const newPackage = await Package.create(
      normalizePackagePayload(request.body)
    );

    return reply.send({
      success: true,
      message: "Package added successfully",
      package: formatPackage(newPackage),
    });
  } catch (error) {
    console.log(error);
    return reply.status(500).send({
      success: false,
      message: "Server Error",
    });
  }
};

const updatePackage = async (request, reply) => {
  const { id } = request.params;

  try {
    const packageData = await Package.findByPk(id);

    if (!packageData) {
      return reply.status(404).send({
        success: false,
        message: "Package not found",
      });
    }

    await packageData.update(normalizePackagePayload(request.body));

    return reply.send({
      success: true,
      message: "Package updated successfully",
      package: formatPackage(packageData),
    });
  } catch (error) {
    console.log(error);
    return reply.status(500).send({
      success: false,
      message: "Server Error",
    });
  }
};

const deletePackage = async (request, reply) => {
  const { id } = request.params;

  try {
    const packageData = await Package.findByPk(id);

    if (!packageData) {
      return reply.status(404).send({
        success: false,
        message: "Package not found",
      });
    }

    await packageData.destroy();

    return reply.send({
      success: true,
      message: "Package deleted successfully",
    });
  } catch (error) {
    console.log(error);
    return reply.status(500).send({
      success: false,
      message: "Server Error",
    });
  }
};

module.exports = {
  getPackages,
  addPackage,
  updatePackage,
  deletePackage,
};