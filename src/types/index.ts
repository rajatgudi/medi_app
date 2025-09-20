export type IMedicalUsageType = {
    uses: string[]
    overdose: string[]
    side_effects: string[]
    precautions: string[]
    chemical_composition: IChemicalComposition
} | null

export interface IChemicalComposition {
    formula: string
    iupac_name: string
    molar_mass: string
}
