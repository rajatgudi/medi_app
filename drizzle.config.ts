import {defineConfig} from 'drizzle-kit'
import config from "./src/config"

export default defineConfig({
    out: './drizzle',
    dialect: "postgresql",
    schema: ["./src/db/schema/users.schema.ts", "./src/db/schema/cart.schema.ts", "./src/db/schema/deliveries.schema.ts", "./src/db/schema/medicines.schema.ts", "./src/db/schema/orders.schema.ts", "./src/db/schema/pharmacies.schema.ts", "./src/db/schema/prescriptions.schema.ts", "./src/db/schema/reservations.schema.ts", "./src/db/schema/stocks.schema.ts"],
    dbCredentials: {
        url: config.database.url,
    }
})