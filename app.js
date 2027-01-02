import express from "express";
import cors from "cors";
const app = express();
export default app;

import addressesRouter from "./api/addresses.js";
import appointmentsRouter from "./api/appointments.js";
import clientsRouter from "./api/clients.js";
import patientsRouter from "./api/patients.js";
import servicesRouter from "./api/services.js";
import getClientFromToken from "./middleware/getClientFromToken.js";
import getTherapistFromToken from "./middleware/getTherapistFromToken.js";
import therapistRouter from "./api/therapists/therapists.js";
import therapistPatientsRouter from "./api/therapists/patients.js";
import therapistAppointmentsRouter from "./api/therapists/appointments.js";
import therapistClientRouter from "./api/therapists/clients.js";
import adminAppointmentsRouter from "./api/admin/appointments.js";
import adminClientsRouter from "./api/admin/clients.js";
import adminPatientsRouter from "./api/admin/patients.js";
import adminServicesRouter from "./api/admin/services.js";
import adminTherapistsRouter from "./api/admin/therapists.js";

// const allowedOrigins = [
//   'http://localhost:5173'
// ];

app.use(express.json());
app.use(getClientFromToken);
app.use(getTherapistFromToken);
app.use(cors({ origin: 'http://localhost:5173' }));

app.use('/api/addresses', addressesRouter);
app.use('/api/appointments', appointmentsRouter);
app.use('/api/clients', clientsRouter);
app.use('/api/patients', patientsRouter);
app.use('/api/services', servicesRouter);

app.use('/api/therapist', therapistRouter);
app.use('/api/therapist/patients', therapistPatientsRouter);
app.use('/api/therapist/appointments', therapistAppointmentsRouter);
app.use('/api/therapist/clients', therapistClientRouter);

app.use('/api/admin/appointments', adminAppointmentsRouter);
app.use('/api/admin/clients', adminClientsRouter);
app.use('/api/admin/patients', adminPatientsRouter);
app.use('/api/admin/services', adminServicesRouter);
app.use('/api/admin/therapists', adminTherapistsRouter);

app.use((err, req, res, next) => {
  switch(err.code) {
    case "23505": return res.status(409).send(err.detail);
    case "42703": return res.status(422).send("ERROR: Invalid patient/client combination");
    default: next(err);
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send(`INTERNAL SERVER ERROR: Please, wait and try again later as we work on a remedy.`)
})