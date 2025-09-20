import {Request, Response} from "express"
import {db} from "../../db";
import {medicinesTable, medicineUsagesTable} from "../../db/schema/medicines.schema";
import {generateAIContent} from "../shared/genAI.controller";
import {medicalUsagePrompt} from "../../constants";
import {IMedicalUsageType} from "../../types";


const getMedicines = async (req: Request, res: Response) => {
    return res.status(200).json({message: "Fetched Medicines"})
}
const getMedicineById = async (req: Request, res: Response) => {
    return res.status(200).json({message: "Fetched Medicine"})
}
const createNewMedicine = async (req: Request, res: Response) => {
    const user = (req as any).user
    if (!user) {
        return res.status(400).json({message: "Unauthorized!"})
    }
    const {sku, name, description, brand, category, price, composition, image, is_prescription_required} = req.body

    const createdMedicine = await db.transaction(async (trx) => {
        const [medicine] = await trx.insert(medicinesTable).values({
            sku,
            name,
            description,
            brand,
            category,
            price,
            composition,
            image,
            is_prescription_required,
            user_id: user.id,
        }).returning()

        if (!medicine) return res.status(401).json({message: "not able to create medicine", success: false})

        // @ts-ignore
        const results: IMedicalUsageType = await generateAIContent(medicalUsagePrompt({
            brand,
            name, composition, category
        }))

        const {
            uses,
            overdose,
            side_effects,
            precautions,
            chemical_composition
        }: any = results
        console.log('results', results)

        if (results) {
            const [usage] = await db.insert(medicineUsagesTable).values({
                medicine_id: medicine.id,
                uses: uses ?? null,
                overdose: overdose ?? null,
                side_effects: side_effects ?? null,
                precautions: precautions ?? null,
                chemical_composition: chemical_composition ?? null,
            }).returning()
            return {...medicine, ...usage}
        }
        return {...medicine,}
    })
    return res.status(200).json({message: "Created Medicines", data: createdMedicine, success: true})

}
const updateMedicine = async (req: Request, res: Response) => {
    return res.status(200).json({message: "Updated Medicine"})
}
const deleteMedicine = async (req: Request, res: Response) => {
    return res.status(200).json({message: "Deleted Medicine"})
}
export {getMedicines, deleteMedicine, updateMedicine, createNewMedicine, getMedicineById}