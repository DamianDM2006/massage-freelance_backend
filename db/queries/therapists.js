import db from "../db.js";
import bcrypt from "bcrypt";

export const createTherapist = async({
  userName,
  password,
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
}) => {
  const hashPass = await bcrypt.hash(password, 10);
  console.log(`hashPass:`, hashPass);
  const sql = `
    INSERT INTO therapists (
    user_name,
    password,
    first_name,
    nickname,
    last_name,
    gender,
    phone,
    email,
    line_user_id,
    address_id,
    birthdate,
    admin)
    VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
    RETURNING *
  `;
  try {
    const { rows: [therapist] } = await db.query(sql, [
      userName,
      hashPass,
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
    ]);
    return therapist;
  } catch(err) {
    throw err;
  }
};

export const getTherapistByLogin = async({ userName, password }) => {
  const sql = `
    SELECT * FROM therapists WHERE user_name = '${userName}'
  `;

  try {
    const { rows: [therapist] } = await db.query(sql);
    if (!therapist) throw new Error(`Therapist does not exist in the database.`);

    const passMatches = await bcrypt.compare(password, therapist.password);
    if (passMatches === false) throw new Error(`Invalid user credentials.`);

    return therapist;
  } catch(err) {
    console.log(`ERROR GETTING THERAPIST BY LOGIN:`, err);
    throw err
  }
};

export const getTherapistById = async(id) => {
  const sql = `
    SELECT * FROM therapists WHERE id = ${id}
  `;

  try {
    const { rows: [therapist]} = await db.query(sql);
    return therapist;
  } catch(err) {
    console.log(`ERROR GETTING THERAPIST BY ID:`, err);
    throw err
  }
};

export const updateTherapistInfo = async() => {
  /** updates last_name, nickname, address_id, phone, email, line_user_id */
};

export const udateTherapistPass = async() => {};