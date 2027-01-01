import express from "express";
const router = express.Router();
export default router;

import requireTherapist from "../../middleware/requireTherapist.js";
import requireBody from "../../middleware/requireBody.js";

router.use(requireTherapist);

// GETS all appointments of THERAPIST

// GETS all FUTURE appointments of THERAPIST

// GETS FUTURE appointments of a specific PATIENT

// GETS FUTURE appointments associated with a specific CLIENT

// GETS a specific appointment

// PATCHES a specific appointment (updates completed)
