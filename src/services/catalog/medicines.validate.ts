import {createInsertSchema} from "drizzle-zod";
import {medicinesTable} from "../../db/schema/medicines.schema";
import {z} from "zod";

const createMedicineSchema = createInsertSchema(medicinesTable)

export const newMedicineSchema = createMedicineSchema.extend({
    sku: z.string().min(4, "expected!").max(128, "cannot exceed more than 128+ characters!"),
    name: z.string().min(3, "expected!").max(100, "cannot exceed more than 100+ characters!"),
    description: z.string().min(3, "expected!").max(255, "cannot exceed more than 255+ characters!"),
    brand: z.string().nonempty(),
    category: z.string().nonempty(),
    price: z.string().nonempty(),
    composition: z.string().nonempty(),
    image: z.url(),
})