const {
  registerService,

  loginService,
} = require("../services/authService");

exports.register = async (req, res) => {
  try {
    const result = await registerService(req.body);

    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.login = async (req, res) => {
  try {
    const result = await loginService(req.body);

    res.json(result);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
