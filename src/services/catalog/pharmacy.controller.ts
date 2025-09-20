import {NextFunction, Request, Response} from "express"
import {db} from "../../db";
import {pharmaciesTable} from "../../db/schema/pharmacies.schema";
import {eq} from "drizzle-orm";
import {paginatedItems} from "../shared/shared.controller";

const getPharmacies = async (req: Request, res: Response) => {
    return res.status(200).json({message: "Fetched pharmacies"})
}
const getPaginatedPharmacies = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log('query', req.query)

        const result = await paginatedItems({
            table: pharmaciesTable,
            dataFilter: "createdAt",
            numericFilters: [],
            query: req.query,
            searchableColumns: []
        })
        res.json(result)
    } catch (e) {
        next(e)
    }
}
const getPharmacyById = async (req: Request, res: Response) => {
    const {id} = req.params
    const [currentPharmacy] = await db.select().from(pharmaciesTable).where(eq(pharmaciesTable.id, id)).limit(1)
    if (!currentPharmacy) return res.status(401).json({message: "Pharmacy not found!", success: false})

    return res.status(200).json({message: "Fetched Pharmacy", data: currentPharmacy, success: true})

}
//current location
// latitude:12.8253952
// longitude:77.6634368
const createNewPharmacy = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = (req as any).user
        if (!user) return res.status(401).json({message: "Unauthorized!", success: false})
        const {name, description, address, geo_point, google_map_link} = req.body

        const [created] = await db.insert(pharmaciesTable).values({
            name,
            description,
            address,
            geo_point,
            google_map_link,
            owner_user_id: user?.id
        }).returning()
        return res.status(201).json({message: "New pharmacy created!", data: created, success: true})
    } catch (err) {
        next(err)
    }

    return res.status(200).json({message: "Created new pharmacy"})
}
const updatePharmacy = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = (req as any).user
        if (!user) return res.status(401).json({message: "Unauthorized!", success: false})
        const {id} = req.params
        const {name, description, address, geo_point, google_map_link} = req.body
        const [currentPharmacy] = await db.select().from(pharmaciesTable).where(eq(pharmaciesTable.id, id)).limit(1)
        if (!currentPharmacy) return res.status(401).json({message: "Pharmacy not found!", success: false})
        const [updated] = await db.update(pharmaciesTable).set({
            name,
            description,
            address,
            geo_point,
            google_map_link
        }).where(eq(pharmaciesTable.id, id)).returning()
        if (!updated) return res.status(403).json({message: "pharmacy not updated", success: false})
        return res.status(203).json({message: "Pharmacy details successfully updated!", data: updated, success: true})
    } catch (e) {
        next(e)
    }
    return res.status(200).json({message: "Updated Pharmacy"})
}
const deletePharmacy = async (req: Request, res: Response) => {
    const user = (req as any).user
    if (!user) return res.status(401).json({message: "Unauthorized!", success: false})
    const {id} = req.params
    const [currentPharmacy] = await db.select().from(pharmaciesTable).where(eq(pharmaciesTable.id, id)).limit(1)
    if (!currentPharmacy) return res.status(401).json({message: "Pharmacy not found!", success: false})
    const [deleted] = await db.delete(pharmaciesTable).where(eq(pharmaciesTable.id, id)).returning()
    if (!deleted) return res.status(403).json({message: "pharmacy not deleted", success: false})
    return res.status(200).json({message: "Deleted pharmacy successfully!"})

}
export {getPharmacies, deletePharmacy, updatePharmacy, createNewPharmacy, getPharmacyById, getPaginatedPharmacies}