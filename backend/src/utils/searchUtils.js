export function parseCsvOrSingle(value) {
  if (!value) return null;
  if (Array.isArray(value)) return value;
  if (typeof value === 'string' && value.includes(',')) return value.split(',').map(v=>v.trim()).filter(Boolean);
  return [value];
}

// Build Mongo match object from query params
export function buildMatchStage(qs) {
  const { q, regions, genders, ageMin, ageMax, categories, tags, paymentMethods, dateFrom, dateTo } = qs;
  const match = {};

  if (q) {
    match.$or = [
      { $text: { $search: q } },
      { customerName: { $regex: q, $options: 'i' } },
      { phoneNumber: { $regex: q, $options: 'i' } }
    ];
  }

  const regList = parseCsvOrSingle(regions);
  if (regList) match.customerRegion = { $in: regList };

  const genList = parseCsvOrSingle(genders);
  if (genList) match.gender = { $in: genList };

  if (ageMin || ageMax) {
    match.age = {};
    if (ageMin) match.age.$gte = Number(ageMin);
    if (ageMax) match.age.$lte = Number(ageMax);
  }

  const catList = parseCsvOrSingle(categories);
  if (catList) match.productCategory = { $in: catList };

  const tagList = parseCsvOrSingle(tags);
  if (tagList) match.tags = { $in: tagList };

  const payList = parseCsvOrSingle(paymentMethods);
  if (payList) match.paymentMethod = { $in: payList };

  if (dateFrom || dateTo) {
    match.date = {};
    if (dateFrom) match.date.$gte = new Date(dateFrom);
    if (dateTo) match.date.$lte = new Date(dateTo);
  }

  return match;
}
