
---

# 🔹 1. Utility Types

```ts
import { SQL, and, asc, desc, eq, gte, ilike, lte, sql } from "drizzle-orm";
import { PgTable } from "drizzle-orm/pg-core";
import { NodePgDatabase } from "drizzle-orm/node-postgres";

type NumericFilter = {
  field: string;
  minKey: string;
  maxKey: string;
};

type PaginationQuery = {
  page?: string;
  limit?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  search?: string;
  dateFrom?: string;
  dateTo?: string;
  [key: string]: string | undefined;
};

type PaginationResult<T> = {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
};
```

---

# 🔹 2. Generic Pagination Utility (TypeScript + Drizzle)

```ts
export async function getPaginatedList<T>({
  db,
  table,
  query,
  searchableColumns = [],
  numericFilters = [],
  dateFilter = "createdAt",
}: {
  db: NodePgDatabase;
  table: PgTable;
  query: PaginationQuery;
  searchableColumns?: string[];
  numericFilters?: NumericFilter[];
  dateFilter?: string;
}): Promise<PaginationResult<T>> {
  const {
    page = "1",
    limit = "20",
    sortBy = dateFilter,
    sortOrder = "desc",
    search,
    dateFrom,
    dateTo,
    ...filters
  } = query;

  const take = Math.min(Number(limit), 100);
  const offset = (Number(page) - 1) * take;

  // Build where conditions
  const conditions: SQL[] = [];

  // Search across multiple columns
  if (search && searchableColumns.length) {
    conditions.push(
      sql`${sql.join(
        searchableColumns.map((col) => ilike((table as any)[col], `%${search}%`)),
        sql` OR `
      )}`
    );
  }

  // Filters (eq only)
  for (const key of Object.keys(filters)) {
    if (filters[key] !== undefined && (table as any)[key]) {
      conditions.push(eq((table as any)[key], filters[key] as any));
    }
  }

  // Date range filter
  if (dateFrom && (table as any)[dateFilter]) {
    conditions.push(gte((table as any)[dateFilter], new Date(dateFrom)));
  }
  if (dateTo && (table as any)[dateFilter]) {
    conditions.push(lte((table as any)[dateFilter], new Date(dateTo)));
  }

  // Numeric filters
  for (const { field, minKey, maxKey } of numericFilters) {
    if (query[minKey] && (table as any)[field]) {
      conditions.push(gte((table as any)[field], Number(query[minKey])));
    }
    if (query[maxKey] && (table as any)[field]) {
      conditions.push(lte((table as any)[field], Number(query[maxKey])));
    }
  }

  const where = conditions.length ? and(...conditions) : undefined;

  // Fetch data
  const items = await db
    .select()
    .from(table)
    .where(where)
    .orderBy(sortOrder === "asc" ? asc((table as any)[sortBy]) : desc((table as any)[sortBy]))
    .limit(take)
    .offset(offset);

  // Count total
  const [{ count }] = await db
    .select({ count: sql<number>`count(*)` })
    .from(table)
    .where(where);

  return {
    data: items as T[],
    pagination: {
      page: Number(page),
      limit: take,
      total: Number(count),
      totalPages: Math.ceil(Number(count) / take),
      hasNextPage: offset + items.length < Number(count),
      hasPrevPage: Number(page) > 1,
    },
  };
}
```

---

# 🔹 3. Example Usage with Existing Schemas

### Medicines API

```ts
import { Router, Request, Response } from "express";
import { db } from "@/db";
import { medicines } from "@/db/schema/medicines";
import { getPaginatedList } from "@/utils/pagination";

const router = Router();

router.get("/medicines", async (req: Request, res: Response) => {
  try {
    const result = await getPaginatedList({
      db,
      table: medicines,
      query: req.query,
      searchableColumns: ["name", "brand", "composition"],
      numericFilters: [
        { field: "price", minKey: "priceMin", maxKey: "priceMax" },
      ],
      dateFilter: "createdAt",
    });

    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
```

---

### Pharmacies API

```ts
import { Router, Request, Response } from "express";
import { db } from "@/db";
import { pharmacies } from "@/db/schema/pharmacies";
import { getPaginatedList } from "@/utils/pagination";

const router = Router();

router.get("/pharmacies", async (req: Request, res: Response) => {
  try {
    const result = await getPaginatedList({
      db,
      table: pharmacies,
      query: req.query,
      searchableColumns: ["name", "address"],
      numericFilters: [{ field: "rating", minKey: "ratingMin", maxKey: "ratingMax" }],
      dateFilter: "createdAt",
    });

    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
```

---

# 🔹 4. Example Response

```json
{
  "data": [
    {
      "id": "med_123",
      "name": "Paracetamol",
      "brand": "Cipla",
      "price": 120,
      "createdAt": "2025-09-18T12:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 46,
    "totalPages": 3,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

---
