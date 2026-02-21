const Log = require("../models/log.model");

const toNumber = (value) => {
  if (value === undefined || value === null || value === "") return null;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? null : parsed;
};

const toDate = (value) => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

const buildLogFilter = (query = {}) => {
  const {
    action,
    userId,
    statusCode,
    labnumber,
    startDate,
    endDate,
    minTime,
    maxTime,
  } = query;

  const filter = {};

  if (action && action !== "all") filter.action = action;
  if (userId && userId !== "all") filter.userId = userId;
  if (statusCode !== undefined && statusCode !== null && statusCode !== "") {
    // Schema stores statusCode as string.
    filter["response.statusCode"] = String(statusCode).trim();
  }
  if (labnumber) filter.labnumber = { $in: [labnumber] };

  const start = toDate(startDate);
  const end = toDate(endDate);
  if (start || end) {
    filter.timestamp = {};
    if (start) filter.timestamp.$gte = start;
    if (end) filter.timestamp.$lte = end;
  }

  const min = toNumber(minTime);
  const max = toNumber(maxTime);
  if (min !== null || max !== null) {
    filter["response.timeMs"] = {};
    if (min !== null) filter["response.timeMs"].$gte = min;
    if (max !== null) filter["response.timeMs"].$lte = max;
  }

  return filter;
};

const getLogs = async (query = {}) => {
  const filter = buildLogFilter(query);

  const logs = await Log.find(filter)
    .populate({ path: "userId", match: { isDel: false } })
    .sort({ timestamp: -1 });

  return logs.filter((item) => item.userId);
};

module.exports = {
  buildLogFilter,
  getLogs,
};
