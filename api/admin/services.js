import express from "express";
const router = express.Router();
export default router;

import {
  createService,
  updateServiceById,
  getAllServices
} from "../../db/queries/services.js";