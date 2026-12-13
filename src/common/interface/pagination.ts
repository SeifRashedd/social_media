export interface IPagination<T = any> {
    data: T,
    meta: {
        documentCount: number;
        currentPage: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;




    }

}