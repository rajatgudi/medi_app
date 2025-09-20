import express from 'express'
import {
    createNewPharmacy,
    deletePharmacy,
    getPaginatedPharmacies,
    getPharmacyById,
    updatePharmacy
} from "./pharmacy.controller";
import {asyncHandler} from "../../middlewares/error.middleware";
import {authenticateUser, authorizedRoles} from "../../middlewares/verify.middleware";
import {allowedRoles} from "../../constants";
import {validateSchema} from "../../middlewares/validation.middleware";
import {newPharmacySchema} from "./pharmacy.validate";

const pharmacyRouter = express.Router()

//GET search all pharmacies
//Todo: implement pagination
//Todo: implement search by filters
//ROLE all auth
pharmacyRouter.get("/pharmacies", authenticateUser, asyncHandler(getPaginatedPharmacies))

//GET pharmacy details by id
//ROLE all auth
pharmacyRouter.get("/pharmacy/:id", authenticateUser, asyncHandler(getPharmacyById))

//POST add new pharmacy
//ROLE vendor | admin
pharmacyRouter.post("/pharmacy", authenticateUser, authorizedRoles([allowedRoles.admin, allowedRoles.vendor]), validateSchema(newPharmacySchema), asyncHandler(createNewPharmacy))

//PUT update pharmacy by id
//ROLE vendor | admin
pharmacyRouter.put("/pharmacy/:id", authenticateUser, authorizedRoles([allowedRoles.admin, allowedRoles.vendor]), asyncHandler(updatePharmacy))

//PUT update pharmacy medicines by pharmacy id & medicine id
//ROLE vendor | admin
pharmacyRouter.put("/pharmacy/:id/medicines/:id", authenticateUser, authorizedRoles([allowedRoles.admin, allowedRoles.vendor]))

//PUT approve pharmacy changes
//ROLE admin
pharmacyRouter.put("/pharmacy/approval/:id", authenticateUser, authorizedRoles([allowedRoles.admin]))

//DELETE delete pharmacy
//ROLE admin
pharmacyRouter.delete("/pharmacy/:id", authenticateUser, authorizedRoles([allowedRoles.admin]), asyncHandler(deletePharmacy))

//DELETE delete pharmacy medicines by pharmacy id & medicine id
//ROLE vendor | admin
pharmacyRouter.delete("pharmacy/:id/medicines/:id", authenticateUser, authorizedRoles([allowedRoles.admin, allowedRoles.vendor]))

export default pharmacyRouter
