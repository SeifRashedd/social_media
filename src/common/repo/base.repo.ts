import type { CreateOptions, HydratedDocument, Model } from "mongoose";

export abstract class BaseRepo<TRawDocType> {
    constructor(protected model: Model<TRawDocType>) { }

    create({ data }: { data: TRawDocType }): Promise<HydratedDocument<TRawDocType>>;
    create({ data, options }: { data: TRawDocType[]; options?: CreateOptions | undefined }): Promise<HydratedDocument<TRawDocType>[]>;
    async create({ data, options }: {
        data: TRawDocType | TRawDocType[];
        options?: CreateOptions | undefined;
    }): Promise<HydratedDocument<TRawDocType> | HydratedDocument<TRawDocType>[]> {
        return await this.model.create(data as any, options);
    }
}
