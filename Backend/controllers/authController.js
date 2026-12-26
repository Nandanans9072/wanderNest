const bcrypt = require("bcrypt");
const User = require("../models/User");

// Signup
const signup = async (request, reply) => {
  const { name, email, password } = request.body;

  try {
    const existingUser = await User.findOne({
      where: { email },
    });

    if (existingUser) {
      return reply.status(400).send({
        success: false,
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hashedPassword,
      role: "user",
    });

    return reply.send({
      success: true,
      message: "Account created successfully",
    });

  } catch (error) {
    console.log(error);

    return reply.status(500).send({
      success: false,
      message: "Server Error",
    });
  }
};

// Login
const login = async (request, reply) => {
  const { email, password } = request.body;

  try {
    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return reply.status(400).send({
        success: false,
        message: "Invalid email or password",
      });
    }

const isMatch = await bcrypt.compare(password, user.password);

if (!isMatch) {
  return reply.status(400).send({
    success: false,
    message: "Invalid email or password",
  });
}

// Only admin can login for now
/*if (user.role !== "admin") {
  return reply.status(403).send({
    success: false,
    message: "Access denied. Admin only.",
  });
}*/

return reply.send({
  success: true,
  message: "Login successful",
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  },
});

  } catch (error) {
    console.log(error);

    return reply.status(500).send({
      success: false,
      message: "Server Error",
    });
  }
};








// Get all users
const getUsers = async (request, reply) => {
  try {
const users = await User.findAll({
  where: {
    role: "user",
  },
  attributes: ["id", "name", "email", "role", "status","created_at"],
  order: [["id", "DESC"]],
});

    return reply.send({
      success: true,
      users,
    });
  } catch (error) {
    console.log(error);

    return reply.status(500).send({
      success: false,
      message: "Server Error",
    });
  }
};

// Delete user
const deleteUser = async (request, reply) => {
  try {
    const { id } = request.params;

    const user = await User.findByPk(id);

    if (!user) {
      return reply.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    await user.destroy();

    return reply.send({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.log(error);

    return reply.status(500).send({
      success: false,
      message: "Server Error",
    });
  }
};

// Block / Unblock user
const toggleUserStatus = async (request, reply) => {
  try {
    const { id } = request.params;

    const user = await User.findByPk(id);

    if (!user) {
      return reply.status(404).send({
        success: false,
        message: "User not found",
      });
    }

    user.status = !user.status;

    await user.save();

    return reply.send({
      success: true,
      message: "Status updated",
      status: user.status,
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
  signup,
  login,
  getUsers,
  deleteUser,
  toggleUserStatus,
};