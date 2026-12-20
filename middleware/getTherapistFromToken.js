import jwt from "jsonwebtoken";
import { getTherapistById } from "../db/queries/therapists.js";

const secretKey = process.env.JWT_SECRET;

const getTherapistFromToken = async(req, res, next) => {
  const authorization = req.headers.authorization;
  if (!authorization || !authorization.startsWith("Bearer ")) return next();

  const token = authorization.split(' ')[1];

  try {
    const decoded = jwt.verify(token, secretKey);
    const therapist = await getTherapistById(decoded.id);
    req.therapist = therapist;
    next();
  } catch(err) {
    res.status(401).send(err.message);
  }
};

export default getTherapistFromToken;