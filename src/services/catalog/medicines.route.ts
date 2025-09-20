import express from "express"
import {asyncHandler} from "../../middlewares/error.middleware";
import {createNewMedicine, deleteMedicine, getMedicineById, getMedicines, updateMedicine} from "./medicines.controller";
import {authenticateUser, authorizedRoles} from "../../middlewares/verify.middleware";
import {allowedRoles} from "../../constants";
import {validateSchema} from "../../middlewares/validation.middleware";
import {newMedicineSchema} from "./medicines.validate";


const medicineRouter = express.Router()

//GET search all medicines
//ROLE admin
//todo: implement pagination
//todo: implement filter by pharmacy / category / filters
medicineRouter.get("/medicines", asyncHandler(getMedicines))

//GET medicine details by id
//ROLE all auth
medicineRouter.get("/medicine/:id", asyncHandler(getMedicineById))

//POST create new medicine for pharmacy
//ROLE vendors | admin
medicineRouter.post("/medicine", authenticateUser, authorizedRoles([allowedRoles.admin, allowedRoles.vendor]), validateSchema(newMedicineSchema), asyncHandler(createNewMedicine))

//PUT update medicine by id
//ROLE vendors | admin
medicineRouter.put("/medicine/:id", asyncHandler(updateMedicine))

//PUT approve medicine
//ROLE admin
medicineRouter.put("/medicine/approve/:id", () => {
})

//DELETE delete medicine by id
//ROLE vendors | admin
medicineRouter.delete("/medicine/:id", asyncHandler(deleteMedicine))

export default medicineRouter