const express = require("express");

const indexRoutes = require("./routes/index.routes");
const healthRoutes = require("./routes/health.routes");
const infoRoutes = require("./routes/info.routes");

const app = express();

app.use(express.json());

app.use(indexRoutes);
app.use(healthRoutes);
app.use(infoRoutes);

module.exports = app;