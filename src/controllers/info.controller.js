const { PORT } = require("../../config/env");

const getInfo = (req, res) => {
  res.status(200).json({
    project: "DevContainer Lab",
    environment: process.env.NODE_ENV || "development",
    port: PORT,
  });
};

module.exports = {
  getInfo,
};