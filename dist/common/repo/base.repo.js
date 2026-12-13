"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRepo = void 0;
class BaseRepo {
    model;
    constructor(model) {
        this.model = model;
    }
    async create({ data, options }) {
        return await this.model.create(data, options);
    }
    async findOne({ filter, projection, options, }) {
        return await this.model.findOne(filter, projection, options);
    }
    async findById({ id, projection, options, }) {
        return await this.model.findById(id, projection, options);
    }
    async find({ filter, options }) {
        const query = this.model.find(filter);
        if (options?.sort) {
            query.sort(options.sort);
        }
        if (options?.['select']) {
            query.select(options['select']);
        }
        if (options?.skip) {
            query.skip(options.skip);
        }
        if (options?.limit) {
            query.limit(options.limit);
        }
        if (options?.lean) {
            query.lean(options.lean);
        }
        if (options?.populate) {
            query.populate(options.populate);
        }
        return await query.exec();
    }
    async countDocuments({ filter, options }) {
        return await this.model.countDocuments(filter, options);
    }
    async pagination({ filter, projection, options, page, limit }) {
        page = Number(page) | 1;
        limit = Number(limit) | 10;
        const skip = (page - 1) * limit;
        const data = await this.find({
            ...(filter ? { filter } : {}),
            projection,
            options: {
                ...options,
                limit,
                skip
            }
        });
        const count = await this.countDocuments(filter ? { filter } : {});
        const totalPages = Math.ceil(count / limit);
        const meta = {
            currentPage: page,
            documentCount: count,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1,
        };
        return { data, meta };
    }
    async updateOne({ filter, update, options }) {
        return await this.model.updateOne(filter, update, options);
    }
    async updateMany({ filter, update, options }) {
        return await this.model.updateMany(filter, update, options);
    }
    async deleteOne({ filter, }) {
        return await this.model.deleteOne(filter);
    }
    async deleteMany({ filter, }) {
        return await this.model.deleteMany(filter);
    }
    async findOneAndUpdate({ filter, update, options, }) {
        return await this.model.findOneAndUpdate(filter, update, { returnDocument: 'after', ...options });
    }
    async findOneAndDelete({ filter, options, }) {
        return await this.model.findOneAndDelete(filter, options);
    }
}
exports.BaseRepo = BaseRepo;
//# sourceMappingURL=base.repo.js.map