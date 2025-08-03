const { Op, where, fn, col } = require("sequelize");

class ApiFeatures {
  constructor(model, queryString) {
    this.model = model;
    this.queryString = queryString;
    this.filter = {};
    this.options = {};
  }

  filter() {
    const queryObj = { ...this.queryString };
    const excludedFields = ["page", "sort", "limit", "fields", "kewyord"];
    excludedFields.forEach((field) => delete queryObj[field]);
  }
  sort() {
    if (typeof this.queryString.sort === "string") {
      const sortBy = this.queryString.sort.split(",").map((field) => {
        if (field.startsWith("-")) {
          return [field.substring(1), "DESC"];
        } else {
          return [field, "ASC"];
        }
      });
      this.options.order = sortBy;
    } else {
      this.options.order = [["createdAt", "DESC"]];
    }
    return this;
  }

  search(modelName) {
    if (this.queryString.keyword) {
      const kewyord = this.queryString.kewyord.toLowerCase();

      if (modelName === "Movies") {
        this.options.where[Op.or] = [
          where(fn("LOWER", col("title")), {
            [Op.like]: `%${kewyord}%`,
          }),
          where(fn("LOWER", col("description")), {
            [Op.like]: `%${kewyord}%`,
          }),
        ];
      } else {
        this.options.where[Op.or] = [
          where(fn("LOWER", col("name")), {
            [Op.like]: `%${keyword}%`,
          }),
        ];
      }
    }
    return this;
  }

  async paginate(documentCounts) {
    const page = this.queryString.page * 1 || 1;
    const limit = this.queryString.limit * 1 || 5;
    const offset = (page - 1) * limit; // (2-1) * 5 = 5

    if (!this.queryString.page && !this.queryString.limit) {
      this.pagination = { total: documentCounts };
      return this;
    }

    this.options.limit = limit;
    this.options.offset = offset;
    this.page = page;

    // هان نحسب total count ونخزن بيانات الـ pagination
    const total =
      documentCounts || (await this.model.count({ where: this.options.where }));

    const pagination = {
      currentPage: page,
      limit,
      noOfPages: Math.ceil(total / limit),
      ...(offset > 0 && { prev: page - 1 }),
      ...(page * limit < total && { next: page + 1 }),
    };
    this.pagination = pagination;

    return this;
  }
}

module.exports = ApiFeatures;
