import {createInsertSchema} from "drizzle-zod";
import {pharmaciesTable} from "../../db/schema/pharmacies.schema";
import {z} from "zod";

const createPharmacySchema = createInsertSchema(pharmaciesTable)

export const newPharmacySchema = createPharmacySchema.extend({
    name: z.string().max(255, "cannot exceed more than 100+ characters"),
    description: z.string().max(255, "cannot exceed more than 255+ characters"),
    address: z.string(),
    geo_point: z.object({
        latitude: z.number().min(-90).max(90),
        longitude: z.number().min(-180).max(180),
    }),
    google_map_link: z.url()
})