import express from "express";
const router = express.Router();
export default router;

import requireTherapist from "../../middleware/requireTherapist.js";
import requirebody from "../../middleware/requireBody.js";

router.use(requireTherapist);

// POSTS creates a new client

// GETS a specific client

// GETS all patients associated with a specific client

