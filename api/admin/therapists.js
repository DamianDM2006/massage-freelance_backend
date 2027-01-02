import express from "express";
const router = express.Router();
export default router;

const secretKey = process.env.JWT_SECRET;

import jwt from "jsonwebtoken";
import requireTherapist from "../../middleware/requireTherapist.js";
import requireAdmin from "../../middleware/requireAdmin.js";
import requireBody from "../../middleware/requireBody.js";

import {
  createTherapist,
  getTherapistByLogin,
  updateTherapistInfo,
  udateTherapistPassword
} from "../../db/queries/therapists.js";

//  Logs in an existing therapist
router.post('/login', requireBody(["userName", "password"]), async(req, res, next) => {
  try {
    const { userName, password } = req.body;
    const therapist = await getTherapistByLogin({ userName, password });
    if (!therapist) return res.status(401).send("INVALID CREDENTIALS: UserName and/or Password.");

    const payload = {
      id: therapist.id,
      admin: therapist.admin,
      nickname: therapist.nickname,
      lastName: therapist.last_name
    };

    const token = jwt.sign(payload, secretKey, {expiresIn: '1w' });
    res.status(201).send(token);
  } catch(err) {
    res.send(err.message);
    next()
  }
});

router.use(requireAdmin);

// POST creates a new Therapist
router.post('/create', requireBody(["lastName", "nickname", "gender"]), async(req, res, next) => {
  try {
    const {
      userName,
      firstName,
      nickname,
      lastName,
      gender,
      phone,
      email,
      lineId,
      addressId,
      birthdate,
      admin
    } = req.body;

    const newTherapist = await createTherapist({
      userName: !userName ? nickname + "@FullMoon" : userName,
      password: "Temp@FullMoon",
      firstName: !firstName ? nickname : firstName,
      nickname: nickname,
      lastName: lastName,
      gender: gender,
      phone: !phone ? "" : phone,
      email: !email ? "" : email,
      lineId: !lineId ? "" : lineId,
      addressId: !addressId ? 1 : addressId,
      birthdate: birthdate,
      admin: !admin ? false : admin
    });

    res.status(201).send(newTherapist);
  } catch(err) {
    console.log(err);
    res.status(409).send(err.detail);
    next()
  }
});

// POST creates a Therapist's schedule