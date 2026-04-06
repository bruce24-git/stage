import User from "../database/models/user.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    return res.status(200).json(users);
  } catch (error) {
    console.error("getAllUsers error:", error);
    return res.status(500).json({ message: "Unable to fetch users." });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }
    return res.status(200).json(user);
  } catch (error) {
    console.error("getUserById error:", error);
    return res.status(500).json({ message: "Unable to fetch user." });
  }
};

export const createUser = async (req, res) => {
  try {
    const { fulname, email, phonenumber } = req.body;
    if (!fulname || !email) {
      return res.status(400).json({ message: "Full name and email are required." });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: "Email already in use." });
    }

    const user = await User.create({ fulname, email, phonenumber });
    return res.status(201).json(user);
  } catch (error) {
    console.error("createUser error:", error);
    return res.status(500).json({ message: "Unable to create user." });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { fulname, email, phonenumber } = req.body;
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    await user.update({ fulname, email, phonenumber });
    return res.status(200).json(user);
  } catch (error) {
    console.error("updateUser error:", error);
    return res.status(500).json({ message: "Unable to update user." });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    await user.destroy();
    return res.status(200).json({ message: "User deleted successfully." });
  } catch (error) {
    console.error("deleteUser error:", error);
    return res.status(500).json({ message: "Unable to delete user." });
  }
};
