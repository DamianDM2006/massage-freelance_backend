import express from "express";
const router = express.Router();
export default router;

import requireAdmin from "../../middleware/requireAdmin.js";
import requireBody from "../../middleware/requireBody.js";

import {
  isAvailable,
  createAppointment,
  getAppointmentsByPatientID,
  getAppointmentsByClientID,
  getAllAppointments,
  cancelAppointment,
  // completedAppointment
} from "../../db/queries/appointments.js";

router.use(requireAdmin);

// GETS all appointments (requiresAdmin)

// GETS all FUTURE appointments (requireAdmin)

// GETS all appointments of a specific PATIENT (requireAdmin)

// GETS FUTURE appointments of a specific PATIENT

// GETS all appointments associated with a specific CLIENT (requireAdmin)

// GETS FUTURE appointments associated with a specific CLIENT

// GETS a specific appointment

// PATCHES a specific appointment (updates completed)

// DELETES a specific appointment (requireAdmin)