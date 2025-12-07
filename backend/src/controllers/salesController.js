import Sale from "../models/Sale.js";

export const getSales = async (req, res) => {
  try {
    const q = req.query;
    const filter = {};

    console.log("MODEL TEST:", Sale); // <--- Debug

    // Search
    if (q.search && q.search.trim() !== "") {
      filter.$or = [
        { customerName: { $regex: q.search, $options: "i" } },
        { phoneNumber: { $regex: q.search, $options: "i" } },
      ];
    }

    // Simple filters
    if (q.region) filter.customerRegion = q.region;
    if (q.gender) filter.gender = q.gender;
    if (q.category) filter.productCategory = q.category;
    if (q.paymentMethod) filter.paymentMethod = q.paymentMethod;

    // Tags
    if (q.tags && q.tags.trim() !== "") {
      filter.tags = { $in: q.tags.split(",") };
    }

    // Age filter
    if (q.minAge || q.maxAge) {
      filter.age = {};
      if (q.minAge) filter.age.$gte = Number(q.minAge);
      if (q.maxAge) filter.age.$lte = Number(q.maxAge);
    }

    // Date filter
    if ((q.startDate && q.startDate !== "") || (q.endDate && q.endDate !== "")) {
      filter.date = {};
      if (q.startDate) filter.date.$gte = new Date(q.startDate);
      if (q.endDate) filter.date.$lte = new Date(q.endDate);
    }

    // Sorting
    const sort = {};
    if (q.sortBy === "date") sort.date = -1;
    if (q.sortBy === "name") sort.customerName = 1;
    if (q.sortBy === "quantity") sort.quantity = -1;

    const limit = Number(q.limit) || 20;
    const page = Number(q.page) || 1;
    const skip = (page - 1) * limit;

    // Database query
    const results = await Sale.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const totalDocs = await Sale.countDocuments(filter);

    res.json({
      data: results,
      total: totalDocs,
      page,
      totalPages: Math.ceil(totalDocs / limit),
    });

  } catch (err) {
    console.error("❌ QUERY ERROR:", err);
    return res.status(500).json({ error: err.message });
  }
};
