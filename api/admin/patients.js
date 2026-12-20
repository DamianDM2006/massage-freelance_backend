import express from "express";
const router = express.Router();
export default router;

import requireTherapist from  "../../middleware/requireTherapist.js";
import requireAdmin from "../../middleware/requireAdmin.js";
import requireBody from "../../middleware/requireBody.js";

import {
  createPatient,
  getAllPatients,
  updatePatientInfo,
  getPatientInfoById,
  getClientByPatientId
} from "../../db/queries/patient_info.js";

router.use(requireTherapist);

// POST creates a new patient

// GETS all patients
router.get("/", async(req, res) => {
  try {
    const patients = await getAllPatients()
  } catch(err) {
    console.log(err);
    res.send(err.message)
  }
});

// GETS a specific patient

// GETS the client of a specific  patient

// PATCH updates a specific patient's contact information


