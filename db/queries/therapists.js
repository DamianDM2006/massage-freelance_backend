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

export const udateTherapistPassword = async() => {};

export const createScheduleByTherapistId = async(id, schedule) => {
  const jsonSchedule = JSON.stringify(schedule);
  try {
    const sql = `
      INSERT INTO therapist_schedules (
        therapist_id,
        day_of_week,
        start_time,
        end_time
      )
      SELECT
       ${id} AS therapist_id,
       s.day::SMALLINT AS day_of_week,
       (s.times->>'start')::TIME AS start_time,
       (s.times->>'end')::TIME AS end_time
      FROM jsonb_each('${jsonSchedule}'::jsonb)
      AS s(day, times)
      ON CONFLICT (therapist_id, day_of_week)
      DO UPDATE SET
        start_time = EXCLUDED.start_time,
        end_time = EXCLUDED.end_time
    `;

    const { rows: [therapistSchedule]} = await db.query(sql);
    return therapistSchedule;
  } catch(err) {
    throw err
  }
};

export const getScheduleByTherapistId = async(id) => {
  try {
    const sql = `
      SELECT
        therapist_id,
        TO_CHAR(TO_DATE(day_of_week::text, 'ID'), 'Day') AS day_name,
        start_time,
        end_time
      FROM therapist_schedules
      WHERE therapist_id = ${id}
      ORDER BY day_of_week
    `;
  } catch(err) {
    console.log(`ERROR GETTING THERAPIST SCHEDULE:`, err);
    throw err
  }
};