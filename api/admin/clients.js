import express from "express";
const router = express.Router();
export default router;

import requireTherapist from "../../middleware/requireTherapist.js";
import requireAdmin from "../../middleware/requireAdmin.js";
import requirebody from "../../middleware/requireBody.js";

 import {
  createClientCreds,
  updateWhichPatientIsClient,
  getAllClientsInfo,
  getClientById
} from "../../db/queries/client_credentials.js";

router.use(requireTherapist);

// POSTS creates a new client

// GETS all clients

// GETS a specific client

// GETS all patients associated with a specific client

// PATCHES updates which patient is the client (requireAdmin)

// PUTS creates a new client from non-client existing patient. (requireAdmin)
