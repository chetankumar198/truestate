import Sale from '../models/Sale.js';
import { buildMatchStage } from '../utils/searchUtils.js';

const PAGE_SIZE = 10;

export async function fetchSales(query) {
  const {
    sortBy = 'date', sortOrder = 'desc', page = 1,
    q, regions, genders, ageMin, ageMax, categories, tags, paymentMethods, dateFrom, dateTo
  } = query;

  const match = buildMatchStage({ q, regions, genders, ageMin, ageMax, categories, tags, paymentMethods, dateFrom, dateTo });

  let sortStage = {};
  if (sortBy === 'date') sortStage = { date: sortOrder === 'asc' ? 1 : -1 };
  else if (sortBy === 'quantity') sortStage = { quantity: sortOrder === 'asc' ? 1 : -1 };
  else if (sortBy === 'customerName') sortStage = { customerName: sortOrder === 'asc' ? 1 : -1 };
  else if (sortBy === 'finalAmount') sortStage = { finalAmount: sortOrder === 'asc' ? 1 : -1 };
  else sortStage = { date: -1 };

  const pageNum = Math.max(1, parseInt(page, 10));

  const pipeline = [
    { $match: match },
    { $sort: sortStage },
    { $facet: {
        metadata: [ { $count: 'total' } ],
        data: [ { $skip: (pageNum - 1) * PAGE_SIZE }, { $limit: PAGE_SIZE } ]
    }}
  ];

  const [agg] = await Sale.aggregate(pipeline).exec();
  const totalItems = (agg && agg.metadata && agg.metadata[0]) ? agg.metadata[0].total : 0;
  const items = agg && agg.data ? agg.data : [];
  const totalPages = Math.ceil(totalItems / PAGE_SIZE);

  return { totalItems, totalPages, currentPage: pageNum, items };
}

export async function getSummaryStats(query) {
  // Simple summary: totalUnits, totalAmount, totalDiscount, uniqueCustomers
  const match = buildMatchStage(query);
  const [agg] = await Sale.aggregate([
    { $match: match },
    { $group: {
      _id: null,
      totalUnits: { $sum: "$quantity" },
      totalAmount: { $sum: "$finalAmount" },
      totalDiscount: { $sum: { $multiply: [ "$discountPercentage", "$totalAmount", 0.01 ] } },
      uniqueCustomers: { $addToSet: "$customerId" }
    }},
    { $project: {
      _id: 0,
      totalUnits: 1,
      totalAmount: 1,
      totalDiscount: 1,
      uniqueCustomers: { $size: "$uniqueCustomers" }
    }}
  ]).exec();

  return agg || { totalUnits: 0, totalAmount: 0, totalDiscount: 0, uniqueCustomers: 0 };
}
