import {PgTable} from "drizzle-orm/pg-core";
import {db} from "../../db";
import {and, asc, desc, eq, SQL, sql} from "drizzle-orm";
import {pharmaciesTable} from "../../db/schema/pharmacies.schema";
import {usersTable} from "../../db/schema/users.schema";

type PaginationQuery = {
    page?: string,
    limit?: string,
    sortBy?: string,
    sortOrder?: "asc" | "desc",
    search?: string
}
type PaginationResult<T> = {
    data: T[];
    pagination: {
        page: number
        limit: number
        total: number
        totalPages: number
        hasNextPage: boolean
        hasPrevPage: boolean
    }
}
type PaginatedItemsType = {
    table: PgTable,
    query: PaginationQuery,
    dataFilter?: string,
    numericFilters?: string[],
    searchableColumns?: string[]
}

export async function paginatedItems<T>({
                                            table,
                                            dataFilter = "createdAt",
                                            numericFilters,
                                            query,
                                            searchableColumns,
                                        }: PaginatedItemsType): Promise<PaginationResult<T>> {
    const {page = "1", search, sortBy = dataFilter, sortOrder = "desc", limit = "20"} = query
    const take = Math.min(Number(limit), 100)
    const offset = (Number(page) - 1) * 100

    //build where conditions
    const conditions: SQL[] = []

    const where = conditions.length ? and(...conditions) : undefined;

    const items = await db
        .select({
            id: pharmaciesTable.id,
            name: pharmaciesTable.name,
            description: pharmaciesTable.description,
            address: pharmaciesTable.address,
            geo_point: pharmaciesTable.geo_point,
            google_map_link: pharmaciesTable.google_map_link,
            is_active: pharmaciesTable.is_active,
            createdAt: pharmaciesTable.createdAt,
            updatedAt: pharmaciesTable.updatedAt,
            owner: {name: usersTable.name, email: usersTable.email, userId: usersTable.id}
        })
        .from(table)
        .orderBy(sortOrder === "asc" ? asc((table as any)?.[sortBy]) : desc((table as any)?.[sortBy]))
        .limit(take)
        .offset(offset)
        .innerJoin(usersTable, eq(pharmaciesTable.owner_user_id, usersTable.id))
    console.log({items, offset, take})

    const [{count}] = await db.select({count: sql<number>`count(*)`}).from(table).where(where)
    return {
        data: items as T[],
        pagination: {
            page: Number(page),
            limit: take,
            total: Number(count),
            totalPages: Math.ceil(Number(count) / take),
            hasNextPage: offset + items.length < Number(count),
            hasPrevPage: Number(page) > 1
        }
    }
}

