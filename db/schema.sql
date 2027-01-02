DROP TABLE IF EXISTS appointments CASCADE;
DROP TABLE IF EXISTS patient_info CASCADE;
DROP TABLE IF EXISTS client_credentials CASCADE;
DROP TABLE IF EXISTS therapist_schedules CASCADE;
DROP TABLE IF EXISTS therapists CASCADE;
DROP TABLE IF EXISTS addresses;
DROP TABLE IF EXISTS services;

CREATE TABLE services (
  id SERIAL PRIMARY KEY,
  title VARCHAR(50) NOT NULL,
  description TEXT NOT NULL
);

CREATE TABLE addresses (
  id SERIAL PRIMARY KEY,
  street_number_1 VARCHAR(100),
  street_number_2 VARCHAR(100),
  apt_unit VARCHAR(10),
  city VARCHAR(30),
  sub_district VARCHAR(40),
  district VARCHAR(40),
  provence_state VARCHAR(40),
  postal_code INT,
  CONSTRAINT unique_address_idx UNIQUE (
    street_number_1,
    street_number_2,
    apt_unit,
    city,
    sub_district,
    district,
    provence_state,
    postal_code   
  )
);

CREATE TABLE therapists (
  id SERIAL PRIMARY KEY,
  user_name VARCHAR(50) UNIQUE NOT NULL,
  password TEXT NOT NULL,
  first_name VARCHAR(30),
  nickname VARCHAR(30) NOT NULL,
  last_name VARCHAR(35) NOT NULL,
  gender VARCHAR(10) NOT NULL,
  phone VARCHAR(20),
  email VARCHAR(100),
  line_user_id VARCHAR(50),
  address_id INT REFERENCES addresses(id),
  birthdate DATE,
  admin BOOLEAN NOT NULL DEFAULT false,
  CONSTRAINT unique_therapist UNIQUE (last_name, nickname, birthdate)
);

CREATE TABLE therapist_schedules (
  id SERIAL PRIMARY KEY,
  therapist_id INT NOT NULL REFERENCES therapists(id) ON DELETE CASCADE,
  day_of_week SMALLINT NOT NULL CHECK (day_of_week BETWEEN 1 AND 7),
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  CONSTRAINT valid_shift CHECK (end_time > start_time),
  CONSTRAINT unique_therapist_day UNIQUE (therapist_id, day_of_week)
);

CREATE TABLE client_credentials (
  id SERIAL PRIMARY KEY,
  user_name VARCHAR(30) UNIQUE NOT NULL,
  password TEXT NOT NULL
);

CREATE TABLE patient_info (
  id SERIAL PRIMARY KEY,
  client_id INT REFERENCES client_credentials(id) NOT NULL,
  first_name VARCHAR(30),
  last_name VARCHAR(35) NOT NULL,
  nickname VARCHAR(30) NOT NULL,
  gender VARCHAR(10) NOT NULL,
  address_id INT REFERENCES addresses(id),
  email VARCHAR(100),
  line_user_id VARCHAR(50),
  phone VARCHAR(20),
  birthdate DATE,
  CONSTRAINT unique_patient UNIQUE (last_name, nickname, birthdate)
);

CREATE TABLE appointments (
  id SERIAL PRIMARY KEY,
  date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  patient_id INT REFERENCES patient_info(id) NOT NULL,
  service_id INT REFERENCES services(id) NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT false,
  CONSTRAINT check_range CHECK (end_time > start_time),
  CONSTRAINT scheduled_times UNIQUE (date, start_time, end_time)
);

ALTER TABLE client_credentials
ADD COLUMN patient_id INT UNIQUE REFERENCES patient_info(id);

ALTER TABLE appointments
ADD COLUMN therapist_id INT REFERENCES therapists(id);
