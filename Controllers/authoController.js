const { createSecretToken } = require("../util/secrateToken");
const bcrypt = require("bcryptjs");
const { usersModel } = require("../Schemas/UsersSchema");

module.exports.Signup = async (req, res, next) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    const existingUser = await usersModel.findOne({ email });
    if (existingUser) {
      return res.json({ message: "User already exists" });
    }
    const user = await usersModel.create({
      firstName,
      lastName,
      email,
      password,
    });
    const token = createSecretToken(user._id);
    res.cookie("token", token, {
      withCredentials: true,
      httpOnly: true,
    });
    res
      .status(201)
      .json({ message: "User signed in successfully", success: true, user });
    next();
  } catch (error) {
    console.error(error);
  }
};

module.exports.Login = async (req, res) => {
  const { email, password } = req.body;

  const user = await usersModel.findOne({ email });
  if (!user) return res.json({ message: "Invalid credentials" });

  const auth = await bcrypt.compare(password, user.password);
  if (!auth) return res.json({ message: "Invalid credentials" });

  const token = createSecretToken(user._id);

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "lax",
  });

  res.status(200).json({
    message: "Login successful",
    success: true,
  });
};

module.exports.EditProfile = async (req, res) => {
  const { firstName, lastName, email } = req.body;

  const user = await usersModel.findByIdAndUpdate(
    req.userId,
    {
      firstName,
      lastName,
      email,
    },
    { new: true },
  );

  res.status(200).json({
    message: "Profile updated successfully",
    success: true,
    user,
  });
};
