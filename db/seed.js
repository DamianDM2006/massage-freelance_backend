import db from "./db.js";
import { faker } from "@faker-js/faker";

import { createAddress } from "./queries/addresses.js";
import { createPatient } from "./queries/patient_info.js";
import { createService } from "./queries/services.js";
import { createClientCreds, updateWhichPatientIsClient } from "./queries/client_credentials.js";
import { createAppointment } from "./queries/appointments.js";
import { createTherapist, createScheduleByTherapistId } from "./queries/therapists.js";

const seedAddresses = async () => {
  const defaultAddress = {
      street1: "No address on file",
      street2: "",
      unit: "",
      city: "",
      subDistrict: "",
      district: "",
      state: "",
      postalCode: 0
  };
  await createAddress(defaultAddress);

  for (let i = 1; i <= 3; i++) {
    const streetLine1 = faker.location.streetAddress(false);
    const unit = faker.location.buildingNumber();
    const city = faker.location.city();

    const address = {
      street1: streetLine1,
      street2: "",
      unit: unit,
      city: city,
      subDistrict: "Huai Racha",
      district: "Huai Rat",
      state: "Buriram",
      postalCode: 31000,
    };
    await createAddress(address);
  }
};

const seedPatients = async () => {
  for (let i = 1; i <= 10; i++) {
    const rawBirthdate = faker.date.birthdate({
      mode: "age",
      min: 13,
      max: 90,
    });
    const birthdate = rawBirthdate.toISOString().split("T")[0];
    const gender = faker.person.sex();
    const firstName = faker.person.firstName(gender);
    const lastName = faker.person.lastName();
    const addressId = Math.floor(Math.random() * 3) + 2;
    const clientId = Math.floor(Math.random() * 3) + 1;
    const email = faker.internet.email({ firstName: firstName });
    const phone = faker.phone.number({ style: "international" });

    const patient = {
      clientId: clientId,
      firstName: firstName,
      lastName: lastName,
      nickname: firstName,
      gender: gender,
      addressId: addressId,
      email: email,
      lineId: '',
      phone: phone,
      birthdate: birthdate
    };

    await createPatient(patient);
    await updateWhichPatientIsClient(clientId, i);
  };
};

const seedServices = async () => {
  for (let i = 1; i <= 3; i++) {
    const title = `Massage Title ${i}`;
    const description = `Description Number ${i}`;
    const service = {
      title: title,
      description: description,
    };
    await createService(service);
  }
};

const seedClients = async () => {
  for (let i = 1; i <= 3; i++) {
    const userName = `Chanpen${i}`;
    const password = `Chanpen${i}`;
    const newClient = {
      userName: userName,
      password: password,
    };
    await createClientCreds(newClient);
  }
};

const seedAppointments = async () => {
  for (let i = 1; i <= 15; i++) {
    const rawDate = faker.date.future();
    const date = rawDate.toISOString().split("T")[0];

    const rawTime = rawDate.toISOString().split("T")[1];
    const time = rawTime.slice(0, 5);
    
    let [hours, minutes] = time.split(":").map(Number);
    hours = (hours + 1) % 24;

    const increasedTime = `${String(hours)}:${String(minutes)}`;    

    const patientID = Math.floor(Math.random() * 10) + 1;
    const serviceID = Math.floor(Math.random() * 3) + 1;

    const appointmentData = {
      date: date,
      startTime: time,
      endTime: increasedTime,
      patientId: patientID,
      serviceId: serviceID,
    };

    await createAppointment(appointmentData);
  }
};

const seedTherapist = async () => {
  const newTherapist = {
    userName: 'Chanpen',
    password: 'Chanpen',
    firstName: 'Chanpen',
    nickname: 'Pen',
    lastName: 'Martinez',
    gender: 'female',
    phone: '',
    email: '',
    lineId: '',
    addressId: 1,
    birthdate: '1984-07-31',
    admin: true
  };
  await createTherapist(newTherapist);
};

const seedTherapistSchedule = async () => {
  const schedule = {};
  for (let d = 1; d < 6; d++) {
    const start = `09:00`;
    const end = `17:00`;
    schedule[`${d}`] = {start: start, end: end};
  };
  await createScheduleByTherapistId(1, schedule);
};

await db.connect();
await seedServices();
await seedClients();
await seedAddresses();
await seedPatients();
await seedAppointments();
await seedTherapist();
await seedTherapistSchedule();
await db.end();
