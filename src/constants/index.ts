export const allowedRoles = {
    customer: "customer",
    vendor: "vendor",
    rider: "rider",
    admin: "admin",
    all: "all"
}
type medicalUsagePromptType = {
    name: string,
    brand: string,
    category: string,
    composition: string,
}
export const medicalUsagePrompt = ({composition, name, category, brand}: medicalUsagePromptType) => {
    return `
You are a medical knowledge assistant.
Provide structured JSON response about the following medicine:
Name: ${name}
Brand: ${brand}
Category: ${category}
Composition: ${composition ?? "N/A"}

Required JSON fields:
{
  "uses": [""],
  "overdose": [""],
  "side_effects": [""],
  "precautions": [""],
  "chemical_composition": {}
}
`;
}