class APIFeatures {
  constructor(query, queryString, filterCondition) {
    this.query = query;
    this.queryString = queryString;
    this.filterCondition = filterCondition;
  }

  search(fields) {
    if (this.queryString.search) {
      const searchRegex = new RegExp(this.queryString.search, "i"); // Case-insensitive regex
      this.query = this.query.find({
        $and: [
          this.filterCondition, // Add the filter condition here
          { $or: fields.map((field) => ({ [field]: { $regex: searchRegex } })) },
        ],
      });
    } else {
      this.query = this.query.find(this.filterCondition); // Add the filter condition if no search is applied
    }
    return this;
  }

  filter() {
    const excludedFields = ["page", "limit", "sort", "fields", "search"];
    let queryObj = { ...this.queryString };
    excludedFields.forEach((el) => delete queryObj[el]);

    // Filtering
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte)\b/g, (match) => `$${match}`);
    queryObj = JSON.parse(queryStr);

    this.query = this.query.find({ ...this.filterCondition, ...queryObj });

    return this;
  }

  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(",").join(" ");
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort("-createdAt");
    }
    return this;
  }

  limitFields() {
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(",").join(" ");
      this.query = this.query.select(fields);
    } else {
      this.query = this.query.select("-__v");
    }
    return this;
  }

  paginate() {
    const page = this.queryString.page * 1 || 1;
    const limit = this.queryString.limit * 1 || 10;
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);

    return this;
  }
}
module.exports = APIFeatures;
