const logService = require("../services/log.service");

exports.getLogs = async (req, res) => {
  try {
    const logs = await logService.getLogs(req.query);
    res.json(logs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};
