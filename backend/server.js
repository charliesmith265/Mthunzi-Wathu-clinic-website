const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const appointmentsFile = path.join(__dirname, "appointments.json");
const adminFile = path.join(__dirname, "admin.json");

const JWT_SECRET = process.env.JWT_SECRET || "temporary_secret_key";

function readJsonFile(filePath, defaultValue) {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(defaultValue, null, 2));
    }

    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data || JSON.stringify(defaultValue));
  } catch {
    return defaultValue;
  }
}

function writeJsonFile(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function verifyAdmin(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendPatientEmail(appointment, status, note) {
  if (!appointment.patientEmail) return;

  const subject =
    status === "Accepted"
      ? "Appointment Accepted - Mthunzi-Wathu Pvt Clinic"
      : "Appointment Update - Mthunzi-Wathu Pvt Clinic";

  const message = `
Hello ${appointment.patientName},

Your appointment request has been ${status.toLowerCase()}.

Appointment Details:
Doctor: ${appointment.doctor}
Service: ${appointment.service}
Date: ${appointment.appointmentDate}
Time: ${appointment.appointmentTime}

Message from clinic:
${note || "Thank you for contacting Mthunzi-Wathu Pvt Clinic."}

Location:
Area-25C Housing, 300m North of Nazarene Theo-College, Lilongwe.

Phone / WhatsApp:
+265 881 51 58 75

Mthunzi-Wathu Pvt Clinic
#Stay Healthy • Health is Wealth
`;

  await transporter.sendMail({
    from: `"Mthunzi-Wathu Pvt Clinic" <${process.env.EMAIL_USER}>`,
    to: appointment.patientEmail,
    subject,
    text: message,
  });
}

app.get("/", (req, res) => {
  res.send("Mthunzi-Wathu Clinic Backend is running");
});

app.post("/api/admin/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingAdmin = readJsonFile(adminFile, null);

    if (existingAdmin && existingAdmin.email) {
      return res.status(400).json({
        message: "Admin account already exists. Please login.",
      });
    }

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = {
      email,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
    };

    writeJsonFile(adminFile, admin);

    res.status(201).json({
      message: "Admin account created successfully.",
    });
  } catch {
    res.status(500).json({
      message: "Failed to create admin account.",
    });
  }
});

app.post("/api/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = readJsonFile(adminFile, null);

    if (!admin || !admin.email) {
      return res.status(404).json({
        message: "No admin account found. Please register first.",
      });
    }

    if (email !== admin.email) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const passwordMatches = await bcrypt.compare(password, admin.password);

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const token = jwt.sign({ email: admin.email }, JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({
      message: "Login successful.",
      token,
      adminEmail: admin.email,
    });
  } catch {
    res.status(500).json({
      message: "Login failed.",
    });
  }
});

app.post("/api/appointments", (req, res) => {
  try {
    const newAppointment = {
      id: Date.now(),
      patientName: req.body.patientName || "",
      patientEmail: req.body.patientEmail || "",
      phone: req.body.phone || "",
      age: req.body.age || "",
      gender: req.body.gender || "",
      doctor: req.body.doctor || "Dr. G. S. Chinomba",
      service: req.body.service || "",
      appointmentDate: req.body.appointmentDate || "",
      appointmentTime: req.body.appointmentTime || "",
      nextOfKin: req.body.nextOfKin || "",
      relationship: req.body.relationship || "",
      message: req.body.message || "",
      status: "Pending",
      adminNote: "",
      createdAt: new Date().toISOString(),
    };

    const appointments = readJsonFile(appointmentsFile, []);
    appointments.push(newAppointment);
    writeJsonFile(appointmentsFile, appointments);

    res.status(201).json({
      message: "Appointment saved successfully.",
      appointment: newAppointment,
    });
  } catch {
    res.status(500).json({
      message: "Could not save appointment.",
    });
  }
});

app.get("/api/appointments", verifyAdmin, (req, res) => {
  try {
    const appointments = readJsonFile(appointmentsFile, []);
    res.json(appointments);
  } catch {
    res.status(500).json({
      message: "Could not read appointments.",
    });
  }
});

app.patch("/api/appointments/:id/status", verifyAdmin, async (req, res) => {
  try {
    const appointmentId = Number(req.params.id);
    const { status, adminNote } = req.body;

    if (!["Accepted", "Rejected", "Done", "Pending"].includes(status)) {
      return res.status(400).json({
        message: "Invalid appointment status.",
      });
    }

    const appointments = readJsonFile(appointmentsFile, []);
    const appointmentIndex = appointments.findIndex(
      (appointment) => appointment.id === appointmentId
    );

    if (appointmentIndex === -1) {
      return res.status(404).json({
        message: "Appointment not found.",
      });
    }

    appointments[appointmentIndex].status = status;
    appointments[appointmentIndex].adminNote = adminNote || "";
    appointments[appointmentIndex].updatedAt = new Date().toISOString();

    writeJsonFile(appointmentsFile, appointments);

    try {
      await sendPatientEmail(
        appointments[appointmentIndex],
        status,
        adminNote
      );
    } catch (emailError) {
      console.log("Email sending failed:", emailError.message);
    }

    res.json({
      message: `Appointment ${status.toLowerCase()} successfully.`,
      appointment: appointments[appointmentIndex],
    });
  } catch {
    res.status(500).json({
      message: "Could not update appointment status.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});