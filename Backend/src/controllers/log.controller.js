// import
const Log = require("../models/log.model");

exports.getLogs = async (req, res) => {
  try {
    const {
      action,
      userId,
      statusCode,
      labnumber,
      startDate,
      endDate,
      minTime,
      maxTime,
    } = req.query;

    const filter = {};

    // action
    if (action && action !== "all") filter.action = action;

    // user
    if (userId && userId !== "all") filter.userId = userId;

    // statusCode
    if (statusCode) filter["response.statusCode"] = Number(statusCode);

    // labnumber (array search)
    if (labnumber) filter.labnumber = { $in: [labnumber] };

    // timestamp range
    if (startDate && endDate) {
      filter.timestamp = { $gte: new Date(startDate), $lte: new Date(endDate) };
    }

    // response time range
    if (minTime && maxTime) {
      filter["response.timeMs"] = { $gte: Number(minTime), $lte: Number(maxTime) };
    }

    // ดึง log + populate user แต่เอาเฉพาะ user ที่ยังไม่ถูกลบ (isDel:false)
    const logs = await Log.find(filter)
      .populate({ path: "userId", match: { isDel: false } })
      .sort({ timestamp: -1 });

    // ถ้า user โดนลบ -> populate จะเป็น null ต้องกรองออก
    const result = logs.filter((x) => x.userId);

    res.json(result);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
