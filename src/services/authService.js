const User = require("../models/User");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

exports.registerService = async (data) => {
  const { name, email, password, photo, phone } = data;

  const userExist = await User.findOne({ email });

  if (userExist) {
    throw new Error("email exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,

    email,

    password: hashedPassword,

    photo,

    phone,
  });

  return user;
};

exports.loginService = async (data) => {
  const { email, password } = data;

  const user = await User.findOne({
    email,
  });

  if (!user) {
    throw new Error("invalid credentials");
  }

  const match = await bcrypt.compare(
    password,

    user.password,
  );

  if (!match) {
    throw new Error("invalid credentials");
  }

  const token = jwt.sign(
    { id: user._id },

    process.env.JWT_SECRET,

    {
      expiresIn: "7d",
    },
  );

  return {
    user,
    token,
  };
};
