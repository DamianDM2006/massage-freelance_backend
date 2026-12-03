import express from "express";
const router = express.Router();
export default router;

import requireAuth from "../middleware/requireAuth.js";
import requireBody from "../middleware/requireBody.js";

import {
  createPatient,
  getAllPatientsByClientId,
  getPatientInfoById,
  updatePatientInfo
} from "../db/queries/patient_info.js";

import { updateWhichPatientIsClient } from "../db/queries/client_credentials.js";

router.use(requireAuth);

/** Gets all patients and patient's information which are related to a client */
router.get("/", async(req, res) => {
  try {
    const patients = await getAllPatientsByClientId(req.client.id);
    res.send(patients);
  } catch(err) {
    console.log(err);
    res.send(err.message)
  }
});

/** Creates new patient information and associates the information with a specific client. */
router.post(
  "/",
  requireBody(["lastName", "nickname", "gender"]),
  async (req, res, next) => {
    try {
      const {
        firstName,
        lastName,
        nickname,
        gender,
        addressId,
        email,
        lineId,
        phone,
        birthdate,
      } = req.body;

      const newPatient = await createPatient({
        clientId: req.client.id,
        firstName: !firstName ? nickname : firstName,
        lastName: lastName,
        nickname: nickname,
        gender: gender,
        addressId: !addressId ? 1 : addressId,
        email: !email ? null : email,
        lineId: !lineId ? null : lineId,
        phone: !phone ? null : phone,
        birthdate: !birthdate ? null : birthdate,
      });

      /** Attaches the patient information to a "new" client */
      if (req.client.patient_id === null) {
        await updateWhichPatientIsClient(req.client.id, newPatient.id);
        next();
      }
      res.status(201).send(newPatient);
    } catch (err) {
      res.status(409).send(err.detail);
      next();
    }
  },
);

router.param("pt", async (req, res, next, id) => {
  try{
    const patient = await getPatientInfoById(id, req.client.id)
    req.patient = patient;
    req.patientId = patient.patient_id;
    next();
  } catch (err) {
    res.status(404).send(err.message);
  }
});

/** Gets a specific patient's information associated with a client */
router.get("/:pt", (req, res) => {
  res.send(req.patient);
});


/** Updates patient's contact information */
router.patch("/:pt", async(req, res) => {
  try{
    const {
      lastName,
      nickname,
      email,
      lineUserId,
      phone
    } = req.body;

    const patient = await updatePatientInfo(req.patientId, req.body, req.client.id)
    res.send(patient);
  } catch (err) {
    res.status(404).send(err.message);
  }
});
