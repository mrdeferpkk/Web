use("acoustic_guard");

db.sensors.aggregate([
  { $match: { location: "Львів" } },
  { $group: { _id: "$status", total: { $sum: 1 } } },
  { $sort: { _id: 1 } }
]);
