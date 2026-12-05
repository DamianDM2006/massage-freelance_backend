import {
  isAvailable,
  createAppointment,
  getAppointmentsByPatientID,
  getAppointmentsByClientID,
  getAllAppointments,
  cancelAppointment,
  completedAppointment
} from "../../db/queries/appointments.js";

router.patch('/:id/:appt', async(req, res, next, id) => {});