import * as mongodb from "mongodb";
import { CreateOptions, HydratedDocument, Model, ProjectionType, QueryFilter, PopulateOptions, QueryOptions, Types, MongooseBaseQueryOptions, UpdateQuery, Query, UpdateWithAggregationPipeline, MongooseUpdateQueryOptions, UpdateWriteOpResult, AnyKeys } from "mongoose";
import { IPagination } from "../interface";



export abstract class BaseRepo<TRawDocType> {
    constructor(protected model: Model<TRawDocType>) { }

    create({ data }: { data: AnyKeys<TRawDocType> }): Promise<HydratedDocument<TRawDocType>>;
    create({ data, options }: { data: AnyKeys<TRawDocType>[]; options?: CreateOptions | undefined }): Promise<HydratedDocument<TRawDocType>[]>;
    async create({ data, options }: {
        data: AnyKeys<TRawDocType> | AnyKeys<TRawDocType>[];
        options?: CreateOptions | undefined
    }): Promise<HydratedDocument<TRawDocType> | HydratedDocument<TRawDocType>[]> {
        return await this.model.create(data as any, options);
    }


    findOne({
        filter,
        projection,
        options,
    }: {
        filter: QueryFilter<TRawDocType>;
        projection?: ProjectionType<TRawDocType> | null | undefined;
        options?: (QueryOptions<TRawDocType> & { lean?: false }) | null | undefined;
    }): Promise<HydratedDocument<TRawDocType> | null>;

    findOne({
        filter,
        projection,
        options,
    }: {
        filter: QueryFilter<TRawDocType>;
        projection?: ProjectionType<TRawDocType> | null | undefined;
        options: QueryOptions<TRawDocType> & { lean: true };
    }): Promise<TRawDocType | null>;

    async findOne({
        filter,
        projection,
        options,
    }: {
        filter: QueryFilter<TRawDocType>;
        projection?: ProjectionType<TRawDocType> | null | undefined;
        options?: (QueryOptions<TRawDocType> & { lean?: boolean | undefined }) | null | undefined;
    }): Promise<HydratedDocument<TRawDocType> | TRawDocType | null> {
        return await this.model.findOne(filter, projection, options);
    }





    findById({
        id,
        projection,
        options,
    }: {
        id: Types.ObjectId,
        projection?: ProjectionType<TRawDocType> | null | undefined;
        options?: (QueryOptions<TRawDocType> & { lean?: false }) | null | undefined;
    }): Promise<HydratedDocument<TRawDocType> | null>;

    findById({
        id,
        projection,
        options,
    }: {
        id: Types.ObjectId,
        projection?: ProjectionType<TRawDocType> | null | undefined;
        options: QueryOptions<TRawDocType> & { lean: true };
    }): Promise<TRawDocType | null>;

    async findById({
        id,
        projection,
        options,
    }: {
        id: Types.ObjectId,
        projection?: ProjectionType<TRawDocType> | null | undefined;
        options?: (QueryOptions<TRawDocType> & { lean?: boolean | undefined }) | null | undefined;
    }): Promise<HydratedDocument<TRawDocType> | TRawDocType | null> {
        return await this.model.findById(id, projection, options);
    }


    async find({
        filter,
        options

    }: {
        filter?: QueryFilter<TRawDocType>,
        projection?: ProjectionType<TRawDocType> | null | undefined,
        options?: QueryOptions<TRawDocType>

    }): Promise<HydratedDocument<TRawDocType>[]> {
        const query = this.model.find(filter)

        if (options?.sort) {
            query.sort(options.sort)
        }
        if (options?.['select']) {
            query.select(options['select'])
        }
        if (options?.skip) {
            query.skip(options.skip)
        }
        if (options?.limit) {
            query.limit(options.limit)
        }
        if (options?.lean) {
            query.lean(options.lean)
        }
        if (options?.populate) {
            query.populate(options.populate as PopulateOptions)
        }

        return await query.exec()
    }


    async countDocuments({
        filter,
        options
    }: {
        filter?: QueryFilter<TRawDocType>,
        options?: (mongodb.CountOptions & MongooseBaseQueryOptions<TRawDocType> & mongodb.Abortable) | null
    }): Promise<number> {
        return await this.model.countDocuments(filter, options);
    }



    async pagination({
        filter,
        projection,
        options,
        page,
        limit
    }: {
        filter?: QueryFilter<TRawDocType> | undefined,
        projection?: ProjectionType<TRawDocType> | null | undefined,
        options?: QueryOptions<TRawDocType> | undefined,
        page?: number | undefined,
        limit?: number | undefined
    }): Promise<IPagination<HydratedDocument<TRawDocType>[]>> {
        page = Number(page) | 1
        limit = Number(limit) | 10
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



    async updateOne({
        filter,
        update,
        options
    }: {
        filter: Query<any, any>,
        update: UpdateQuery<TRawDocType> | UpdateWithAggregationPipeline,
        options?: (mongodb.UpdateOptions & MongooseUpdateQueryOptions<TRawDocType>) | null

    }): Promise<UpdateWriteOpResult> {
        return await this.model.updateOne(filter, update, options)
    }



    async updateMany({
        filter,
        update,
        options
    }: {
        filter: Query<any, any>,
        update: UpdateQuery<TRawDocType> | UpdateWithAggregationPipeline,
        options?: (mongodb.UpdateOptions & MongooseUpdateQueryOptions<TRawDocType>) | null

    }): Promise<UpdateWriteOpResult> {
        return await this.model.updateMany(filter, update, options)
    }



    async deleteOne({
        filter,
    }: {
        filter?: Query<any, any>,
    }): Promise<mongodb.DeleteResult> {
        return await this.model.deleteOne(filter)
    }



    async deleteMany({
        filter,
    }: {
        filter: Query<any, any>,
    }): Promise<mongodb.DeleteResult> {
        return await this.model.deleteMany(filter)
    }




    async findOneAndUpdate({
        filter,
        update,
        options,
    }: {
        filter: QueryFilter<TRawDocType>,
        update: UpdateQuery<TRawDocType>,
        options: QueryOptions<TRawDocType>
    }): Promise<HydratedDocument<TRawDocType> | TRawDocType | null> {
        return await this.model.findOneAndUpdate(filter, update, { returnDocument: 'after', ...options });
    }



    async findOneAndDelete({
        filter,
        options,
    }: {
        filter: QueryFilter<TRawDocType>,
        options: QueryOptions<TRawDocType>
    }): Promise<HydratedDocument<TRawDocType> | TRawDocType | null> {
        return await this.model.findOneAndDelete(filter, options);
    }














}



