import express from "express";
const router = express.Router();
export default router;

import requireTherapist from "../../middleware/requireTherapist.js";
import requireBody from "../../middleware/requireBody.js";

import {
  createPatient,
  updatePatientInfo,
  getPatientInfoById,
  getClientByPatientId
} from "../../db/queries/patient_info.js";

router.use(requireTherapist);

// POST creates a new patient

// GET a specific patient

// GET the client of a specific patient

// PATCH updates a specific patient's contact information
