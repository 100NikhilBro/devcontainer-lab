const getHome = (req, res) => {
  res.status(200).json({
    message: "Welcome to DevContainer Lab"
  });
};

module.exports = {
  getHome,
};