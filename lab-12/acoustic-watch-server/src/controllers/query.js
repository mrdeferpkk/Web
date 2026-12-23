export function bad(message) {
  return Object.assign(new Error(message), { status: 400 });
}

export function numberValue(value, key, min, max, integer = false) {
  if (typeof value !== "string" || !value.trim()) throw bad(key);
  const number = Number(value);
  if (!Number.isFinite(number) || number < min || number > max
      || (integer && !Number.isInteger(number))) {
    throw bad(key);
  }
  return number;
}

export function parseQuery(query) {
  const allowed = ["status", "location", "minBattery", "maxBattery",
    "minNoise", "maxNoise", "search", "isOnline", "sort", "order",
    "page", "limit"];

  for (const [key, value] of Object.entries(query)) {
    if (!allowed.includes(key) || typeof value !== "string"
        || !value.trim() || value.length > 100) {
      throw bad(key);
    }
  }

  const filter = {};
  if (query.status !== undefined) {
    if (!["active", "inactive", "maintenance"].includes(query.status)) {
      throw bad("status");
    }
    filter.status = query.status;
  }
  if (query.location !== undefined) filter.location = query.location.trim();

  for (const [field, lowKey, highKey, max] of [
    ["batteryLevel", "minBattery", "maxBattery", 100],
    ["noiseLevel", "minNoise", "maxNoise", 140]
  ]) {
    const range = {};
    if (query[lowKey] !== undefined) {
      range.$gte = numberValue(query[lowKey], lowKey, 0, max);
    }
    if (query[highKey] !== undefined) {
      range.$lte = numberValue(query[highKey], highKey, 0, max);
    }
    if (range.$gte !== undefined && range.$lte !== undefined
        && range.$gte > range.$lte) {
      throw bad(`${lowKey} > ${highKey}`);
    }
    if (Object.keys(range).length) filter[field] = range;
  }

  if (query.isOnline !== undefined) {
    if (!["true", "false"].includes(query.isOnline)) throw bad("isOnline");
    filter.isOnline = query.isOnline === "true";
  }

  if (query.search !== undefined) {
    const escaped = query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = { $regex: escaped, $options: "i" };
    filter.$or = [{ name: pattern }, { location: pattern }];
  }

  const field = query.sort || "createdAt";
  if (!["name", "location", "batteryLevel", "noiseLevel", "createdAt"].includes(field)) {
    throw bad("sort");
  }
  if (query.order && !["asc", "desc"].includes(query.order)) throw bad("order");

  const sort = { [field]: query.order === "asc" ? 1 : -1, _id: 1 };
  const page = numberValue(query.page ?? "1", "page", 1, 10000, true);
  const limit = numberValue(query.limit ?? "10", "limit", 1, 100, true);
  return { filter, sort, page, limit, skip: (page - 1) * limit };
}
