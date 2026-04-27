import { useEffect, useState } from "react";
import doctorPhoto from "./assets/dr-chinomba.jpg";
import "./App.css";

const whatsappNumber = "265881515875";
const API_URL = "http://localhost:5000/api/appointments";
const ADMIN_LOGIN_URL = "http://localhost:5000/api/admin/login";
const STATUS_URL = "http://localhost:5000/api/appointments";

const services = [
  {
    title: "General Consultation",
    icon: "🩺",
    description:
      "Professional medical consultation, assessment, diagnosis, treatment guidance, and follow-up care.",
  },
  {
    title: "Ultrasound Scan Services",
    icon: "🖥️",
    description:
      "Ultrasound scan services available by booking for patients who need imaging support.",
  },
  {
    title: "Laboratory Services",
    icon: "🧪",
    description:
      "Laboratory testing and diagnostic support to help doctors make informed treatment decisions.",
  },
  {
    title: "Pharmacy Support",
    icon: "💊",
    description:
      "Medication guidance, prescription support, and patient education on medicine use.",
  },
  {
    title: "Outpatient Services",
    icon: "🚑",
    description:
      "Walk-in patient care, enquiries, checkups, and general treatment support.",
  },
  {
    title: "Maternal & Child Health",
    icon: "🤱",
    description: "Supportive care for mothers, babies, children, and families.",
  },
];

const departments = [
  {
    name: "Reception & Administration",
    icon: "👥",
    details:
      "Handles patient registration, enquiries, appointment scheduling, patient guidance, and general clinic communication.",
  },
  {
    name: "Consultation Room",
    icon: "👨‍⚕️",
    details:
      "Provides private medical consultation, patient assessment, diagnosis, treatment planning, and follow-up guidance.",
  },
  {
    name: "Laboratory Department",
    icon: "🧪",
    details:
      "Supports diagnostic testing and laboratory services to help the doctor make informed treatment decisions.",
  },
  {
    name: "Pharmacy Department",
    icon: "💊",
    details:
      "Supports medicine dispensing, prescription guidance, patient medication education, and pharmaceutical support.",
  },
  {
    name: "Ultrasound Unit",
    icon: "🖥️",
    details:
      "Provides ultrasound imaging services by booking for patients who require scan support and medical imaging.",
  },
  {
    name: "Health Records",
    icon: "📁",
    details:
      "Supports organized patient information, medical records, clinic documentation, and continuity of care.",
  },
];

const team = [
  {
    name: "Dr. G. S. Chinomba",
    role: "Medical Doctor / Clinic Director",
    photo: doctorPhoto,
  },
  { name: "Nursing Team", role: "Patient Care Support", icon: "👩‍⚕️" },
  { name: "Laboratory Team", role: "Diagnostics & Testing", icon: "🧪" },
  { name: "Reception Team", role: "Bookings & Enquiries", icon: "👥" },
];

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedService, setSelectedService] = useState(services[0]);
  const [selectedDept, setSelectedDept] = useState(departments[0]);
  const [slide, setSlide] = useState(0);

  const slides = [
    {
      title: "Quality Healthcare, Compassionate Care",
      subtitle:
        "Professional medical care in Area-25C Housing, 300m North of Nazarene Theo-College.",
      icon: "❤",
    },
    {
      title: "Ultrasound Scan Services Available",
      subtitle:
        "Patients can enquire and book ultrasound scan services directly through the clinic.",
      icon: "🖥️",
    },
    {
      title: "Open 24HRS for Enquiries",
      subtitle: "Contact the clinic anytime through WhatsApp for booking and patient support.",
      icon: "🚑",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((current) => (current + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    function checkHash() {
      if (window.location.hash === "#admin-login") {
        setPage("adminLogin");
      }
    }

    checkHash();
    window.addEventListener("hashchange", checkHash);

    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  function goTo(newPage) {
    setPage(newPage);
    window.scrollTo(0, 0);
  }

  function openService(service) {
    setSelectedService(service);
    goTo("serviceDetails");
  }

  const isAdminPage = page === "adminLogin" || page === "admin";

  return (
    <div className="site">
      {!isAdminPage && <TopBar />}
      {!isAdminPage && <Header goTo={goTo} openService={openService} />}

      {page === "home" && (
        <HomePage
          slides={slides}
          slide={slide}
          setSlide={setSlide}
          goTo={goTo}
          openService={openService}
        />
      )}

      {page === "doctor" && <DoctorPage />}
      {page === "services" && <ServicesPage openService={openService} />}
      {page === "serviceDetails" && <ServiceDetails service={selectedService} goTo={goTo} />}
      {page === "departments" && (
        <DepartmentsPage selectedDept={selectedDept} setSelectedDept={setSelectedDept} />
      )}
      {page === "booking" && <BookingPage />}
      {page === "contact" && <ContactPage />}
      {page === "adminLogin" && <AdminLogin goTo={goTo} />}
      {page === "admin" && <AdminDashboard goTo={goTo} />}

      {!isAdminPage && <Footer />}

      {!isAdminPage && (
        <a
          className="floatingWhatsapp"
          href={`https://wa.me/${whatsappNumber}?text=Hello%20Mthunzi-Wathu%20Pvt%20Clinic,%20I%20would%20like%20to%20make%20an%20enquiry.`}
          target="_blank"
          rel="noreferrer"
        >
          ☎
        </a>
      )}
    </div>
  );
}

function TopBar() {
  return (
    <div className="topbar">
      <a
        href="https://www.google.com/maps/search/?api=1&query=Mthunzi-Wathu%20Private%20Clinic%20Area%2025C%20Lilongwe%20Malawi"
        target="_blank"
        rel="noreferrer"
      >
        📍 Area-25C Housing, 300m North of Nazarene Theo-College
      </a>

      <span>📞 +265 881 51 58 75</span>
      <span>🕘 Open 24HRS</span>
    </div>
  );
}

function Header({ goTo, openService }) {
  const [showServices, setShowServices] = useState(false);

  return (
    <header className="header">
      <div className="brandArea" onClick={() => goTo("home")}>
        <div className="clinicLogo">❤</div>

        <div className="brandText">
          <h1>MTHUNZI-WATHU</h1>
          <h2>PVT CLINIC</h2>
        </div>

        <div className="doctorSmall">
          <img src={doctorPhoto} alt="Dr. G. S. Chinomba" />
          <div>
            <strong>Dr. G. S. Chinomba</strong>
            <small>Medical Doctor</small>
          </div>
        </div>
      </div>

      <nav className="nav">
        <button onClick={() => goTo("home")}>Home</button>
        <button onClick={() => goTo("doctor")}>Doctor</button>

        <div
          className="dropdown"
          onMouseEnter={() => setShowServices(true)}
          onMouseLeave={() => setShowServices(false)}
        >
          <button onClick={() => goTo("services")}>Services ▾</button>

          {showServices && (
            <div className="dropdownMenu">
              {services.map((service) => (
                <button key={service.title} onClick={() => openService(service)}>
                  {service.title}
                </button>
              ))}
            </div>
          )}
        </div>

        <button onClick={() => goTo("departments")}>Departments</button>
        <button onClick={() => goTo("booking")}>Booking</button>
        <button onClick={() => goTo("contact")}>Contact</button>
      </nav>

      <button className="bookBtn" onClick={() => goTo("booking")}>
        Book Appointment
      </button>
    </header>
  );
}

function HomePage({ slides, slide, setSlide, goTo, openService }) {
  return (
    <>
      <section className="sliderHero">
        <div className="slideText">
          <p className="badge">🚑 Medical Doctor Clinic in Lilongwe</p>
          <h1>{slides[slide].title}</h1>
          <p>{slides[slide].subtitle}</p>

          <div className="heroButtons">
            <button onClick={() => goTo("booking")} className="primaryBtn">
              Book Appointment
            </button>

            <a
              className="whatsappBtn"
              href={`https://wa.me/${whatsappNumber}?text=Hello%20Mthunzi-Wathu%20Pvt%20Clinic,%20I%20would%20like%20to%20make%20an%20enquiry.`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>

        <div className="slideVisual">
          <div className="medicalShape">
            <span>{slides[slide].icon}</span>
          </div>
        </div>

        <div className="dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={slide === index ? "activeDot" : ""}
              onClick={() => setSlide(index)}
            ></button>
          ))}
        </div>
      </section>

      <section className="homeIntro reveal">
        <div>
          <p className="label">Welcome</p>
          <h2>MTHUNZI-WATHU PVT CLINIC</h2>
          <p>
            Mthunzi-Wathu Pvt Clinic is a Medical Doctor Clinic located in
            Area-25C Housing, 300m North of Nazarene Theo-College. The clinic
            provides professional medical care, enquiries, booking support, and
            patient-centered services.
          </p>
        </div>

        <div className="introCard">
          <h3>Clinic Highlights</h3>
          <p>✓ Open 24HRS</p>
          <p>✓ Doctor-led clinic</p>
          <p>✓ WhatsApp booking</p>
          <p>✓ Easy location in Area 25C</p>
        </div>
      </section>

      <section className="teamSection reveal">
        <p className="label center">Our Team</p>
        <h2 className="centerTitle">Meet Our Clinic Team</h2>

        <div className="teamGrid">
          {team.map((member) => (
            <div className="teamCard popCard" key={member.name}>
              {member.photo ? (
                <img src={member.photo} alt={member.name} />
              ) : (
                <div className="teamPlaceholder">{member.icon}</div>
              )}
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section reveal">
        <p className="label center">Our Services</p>
        <h2 className="centerTitle">Featured Medical Services</h2>

        <div className="serviceGrid">
          {services.slice(0, 4).map((service) => (
            <div
              className="serviceCard popCard"
              key={service.title}
              onClick={() => openService(service)}
            >
              <div className="serviceIcon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button>View Details</button>
            </div>
          ))}
        </div>
      </section>

      <section className="featuresSection reveal">
        <p className="label center">Quick Facts</p>
        <h2 className="centerTitle">See What Mthunzi-Wathu Provides for Your Health</h2>

        <div className="featuresGrid">
          <Feature icon="🩺" title="General Consultation" text="Professional consultation and patient assessment." />
          <Feature icon="🖥️" title="Ultrasound Scan" text="Ultrasound services available through booking." />
          <Feature icon="🚑" title="24HRS Enquiries" text="Patients can contact the clinic anytime." />
          <Feature icon="💊" title="Pharmacy Support" text="Medication guidance and prescription support." />
          <Feature icon="🧪" title="Laboratory Support" text="Testing and diagnostic assistance." />
          <Feature icon="📍" title="Easy Location" text="Located in Area-25C Housing, Lilongwe." />
        </div>
      </section>
    </>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="featureItem popCard">
      <div className="featureIcon">{icon}</div>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

function DoctorPage() {
  return (
    <section className="pageSection">
      <div className="pageTitle">
        <p>Clinic Leadership</p>
        <h2>Meet the Doctor</h2>
      </div>

      <div className="doctorProfile">
        <img src={doctorPhoto} alt="Dr. G. S. Chinomba" />

        <div>
          <h2>Dr. G. S. Chinomba</h2>
          <h3>Medical Doctor</h3>
          <p>
            Mthunzi-Wathu Pvt Clinic is led by Dr. G. S. Chinomba, providing
            professional and compassionate medical care to patients in Lilongwe.
          </p>
          <p>
            The clinic focuses on patient-centered care, medical consultation,
            enquiries, booking, and reliable healthcare support.
          </p>

          <a
            className="primaryBtn"
            href={`https://wa.me/${whatsappNumber}?text=Hello%20Doctor,%20I%20would%20like%20to%20make%20an%20enquiry%20with%20Mthunzi-Wathu%20Pvt%20Clinic.`}
            target="_blank"
            rel="noreferrer"
          >
            Contact Clinic
          </a>
        </div>
      </div>
    </section>
  );
}

function ServicesPage({ openService }) {
  return (
    <section className="pageSection">
      <div className="pageTitle">
        <p>Clinic Services</p>
        <h2>Our Medical Services</h2>
      </div>

      <div className="serviceGrid">
        {services.map((service) => (
          <div
            className="serviceCard popCard"
            key={service.title}
            onClick={() => openService(service)}
          >
            <div className="serviceIcon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <button>Open Service Page</button>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServiceDetails({ service, goTo }) {
  return (
    <section className="pageSection">
      <div className="detailsPage">
        <div>
          <button className="backBtn" onClick={() => goTo("services")}>
            ← Back to Services
          </button>

          <span className="bigIcon">{service.icon}</span>
          <h2>{service.title}</h2>
          <p>{service.description}</p>

          <p>Patients can contact the clinic for more information or book an appointment directly through WhatsApp.</p>

          <button className="primaryBtn" onClick={() => goTo("booking")}>
            Book This Service
          </button>
        </div>

        <div className="detailsBox">
          <h3>Service Information</h3>
          <p>Clinic: Mthunzi-Wathu Pvt Clinic</p>
          <p>Location: Area-25C Housing, Lilongwe</p>
          <p>Status: Available</p>
          <p>Booking: Required where applicable</p>
        </div>
      </div>
    </section>
  );
}

function DepartmentsPage({ selectedDept, setSelectedDept }) {
  return (
    <section className="pageSection">
      <div className="pageTitle">
        <p>Clinic Departments</p>
        <h2>Departments & Units</h2>
      </div>

      <div className="departmentCardsGrid">
        {departments.map((dept) => (
          <div
            key={dept.name}
            className={selectedDept.name === dept.name ? "departmentCard activeDepartmentCard" : "departmentCard"}
            onClick={() => setSelectedDept(dept)}
          >
            <div className="departmentIcon">{dept.icon}</div>
            <h3>{dept.name}</h3>
            <p>{dept.details}</p>
            <button>View Details</button>
          </div>
        ))}
      </div>

      <div className="departmentDetailsBox">
        <div>
          <span className="bigIcon">{selectedDept.icon}</span>
        </div>

        <div>
          <h2>{selectedDept.name}</h2>
          <p>{selectedDept.details}</p>
          <p>This department supports the clinic in delivering organized, professional, and patient-centered healthcare services.</p>
        </div>
      </div>
    </section>
  );
}

function BookingPage() {
  const [form, setForm] = useState({
    patientName: "",
    patientEmail: "",
    phone: "",
    age: "",
    gender: "",
    doctor: "Dr. G. S. Chinomba",
    service: "",
    appointmentDate: "",
    appointmentTime: "",
    nextOfKin: "",
    relationship: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  function updateForm(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function submitBooking(e) {
    e.preventDefault();
    setStatus("Submitting appointment...");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Failed to submit booking");
      }

      setStatus("Appointment submitted successfully. It is now visible in the Doctor Admin Dashboard.");

      setForm({
        patientName: "",
        patientEmail: "",
        phone: "",
        age: "",
        gender: "",
        doctor: "Dr. G. S. Chinomba",
        service: "",
        appointmentDate: "",
        appointmentTime: "",
        nextOfKin: "",
        relationship: "",
        message: "",
      });
    } catch {
      setStatus("Booking could not be submitted. Make sure the Node.js backend is running.");
    }
  }

  return (
    <section className="bookingPage">
      <div className="bookingLeft">
        <p className="label">Online Appointment Booking</p>
        <h2>Book an Appointment</h2>
        <p>
          Fill in the patient details below. The appointment will be saved in the system and appear in Dr. G. S. Chinomba’s admin dashboard.
        </p>

        <div className="hours">
          <h3>Booking Information</h3>
          <p><span>Doctor</span><b>Dr. G. S. Chinomba</b></p>
          <p><span>Clinic</span><b>Mthunzi-Wathu Pvt Clinic</b></p>
          <p><span>Status</span><b>Online Booking Active</b></p>
        </div>
      </div>

      <form className="appointmentForm" onSubmit={submitBooking}>
        <h3>Patient Information</h3>

        <input name="patientName" placeholder="Patient Full Name" value={form.patientName} onChange={updateForm} required />
        <input type="email" name="patientEmail" placeholder="Patient Email (optional)" value={form.patientEmail} onChange={updateForm} />
        <input name="phone" placeholder="Phone Number" value={form.phone} onChange={updateForm} required />
        <input name="age" placeholder="Age" value={form.age} onChange={updateForm} required />

        <select name="gender" value={form.gender} onChange={updateForm} required>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <h3>Appointment Details</h3>

        <input name="doctor" value={form.doctor} readOnly className="readonlyInput" />

        <select name="service" value={form.service} onChange={updateForm} required>
          <option value="">Select Service</option>
          {services.map((service) => (
            <option key={service.title} value={service.title}>{service.title}</option>
          ))}
        </select>

        <input type="date" name="appointmentDate" value={form.appointmentDate} onChange={updateForm} required />
        <input type="time" name="appointmentTime" value={form.appointmentTime} onChange={updateForm} required />

        <h3>Next of Kin Information</h3>

        <input name="nextOfKin" placeholder="Next of Kin Name" value={form.nextOfKin} onChange={updateForm} />
        <input name="relationship" placeholder="Relationship" value={form.relationship} onChange={updateForm} />

        <textarea name="message" placeholder="Reason for visit / symptoms / message" value={form.message} onChange={updateForm}></textarea>

        <button type="submit">Submit Appointment</button>
        {status && <p className="bookingStatus">{status}</p>}
      </form>
    </section>
  );
}

function AdminLogin({ goTo }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState("");

  function updateForm(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function loginAdmin(e) {
    e.preventDefault();
    setStatus("Logging in...");

    try {
      const response = await fetch(ADMIN_LOGIN_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("adminEmail", data.adminEmail);

      window.location.hash = "";
      goTo("admin");
    } catch (error) {
      setStatus(error.message || "Invalid login details.");
    }
  }

  return (
    <section className="adminLoginPage">
      <form className="adminLoginBox" onSubmit={loginAdmin}>
        <h2>Doctor Admin Login</h2>
        <p>Login to access appointment bookings.</p>

        <input type="email" name="email" placeholder="Doctor Email" value={form.email} onChange={updateForm} required />
        <input type="password" name="password" placeholder="Doctor Password" value={form.password} onChange={updateForm} required />

        <button type="submit">Login</button>
        {status && <p className="adminError">{status}</p>}
      </form>
    </section>
  );
}

function AdminDashboard({ goTo }) {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const token = localStorage.getItem("adminToken");

  async function fetchAppointments() {
    try {
      setLoading(true);

      const response = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not fetch appointments");
      }

      setAppointments(data.reverse());
      setError("");
    } catch {
      setError("Could not load appointments. Please login again or check backend.");
    } finally {
      setLoading(false);
    }
  }

  async function updateAppointmentStatus(id, newStatus) {
    const adminNote = prompt(`Write a message to the patient for this ${newStatus.toLowerCase()} appointment:`);

    try {
      const response = await fetch(`${STATUS_URL}/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus, adminNote: adminNote || "" }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not update appointment");
      }

      alert(data.message);
      fetchAppointments();
    } catch (error) {
      alert(error.message || "Could not update appointment status.");
    }
  }

  function logoutAdmin() {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminEmail");
    window.location.hash = "admin-login";
    goTo("adminLogin");
  }

  useEffect(() => {
    if (!token) {
      goTo("adminLogin");
    } else {
      fetchAppointments();
    }
  }, []);

  if (!token) {
    return (
      <section className="adminLoginPage">
        <div className="adminLoginBox">
          <h2>Access Denied</h2>
          <p>Please login as doctor to view appointments.</p>
          <a className="primaryBtn" href="#admin-login">Go to Doctor Login</a>
        </div>
      </section>
    );
  }

  return (
    <section className="adminPage">
      <div className="adminHeader">
        <div>
          <p className="label">Doctor Admin Section</p>
          <h2>Dr. G. S. Chinomba Dashboard</h2>
          <p>View, accept, or reject appointment bookings submitted by patients.</p>
        </div>

        <div className="adminActions">
          <button className="primaryBtn" onClick={fetchAppointments}>Refresh Appointments</button>
          <button className="logoutBtn" onClick={logoutAdmin}>Logout</button>
        </div>
      </div>

      <div className="adminStats">
        <div><h3>{appointments.length}</h3><p>Total Appointments</p></div>
        <div><h3>{appointments.filter((a) => a.status === "Pending").length}</h3><p>Pending</p></div>
        <div><h3>Dr. G. S. Chinomba</h3><p>Assigned Doctor</p></div>
      </div>

      {loading && <p className="adminNotice">Loading appointments...</p>}
      {error && <p className="adminError">{error}</p>}

      {!loading && !error && appointments.length === 0 && (
        <p className="adminNotice">No appointments submitted yet.</p>
      )}

      {!loading && !error && appointments.length > 0 && (
        <div className="tableWrap">
          <table className="appointmentsTable">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Service</th>
                <th>Date</th>
                <th>Time</th>
                <th>Gender</th>
                <th>Status</th>
                <th>Message</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td><strong>{appointment.patientName}</strong><br /><small>Age: {appointment.age}</small></td>
                  <td>{appointment.phone}</td>
                  <td>{appointment.patientEmail || "No email"}</td>
                  <td>{appointment.service}</td>
                  <td>{appointment.appointmentDate}</td>
                  <td>{appointment.appointmentTime}</td>
                  <td>{appointment.gender}</td>
                  <td><span className={`statusBadge ${appointment.status.toLowerCase()}`}>{appointment.status}</span></td>
                  <td>{appointment.message || "No message"}</td>
                  <td>
                    <div className="actionButtons">
                      <button className="acceptBtn" onClick={() => updateAppointmentStatus(appointment.id, "Accepted")}>Accept</button>
                      <button className="rejectBtn" onClick={() => updateAppointmentStatus(appointment.id, "Rejected")}>Reject</button>
                      <button className="doneBtn" onClick={() => updateAppointmentStatus(appointment.id, "Done")}>Done</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function ContactPage() {
  return (
    <section className="contactPage">
      <div>
        <h2>Contact & Location</h2>
        <p><strong>Location:</strong> Area-25C Housing, 300m North of Nazarene Theo-College, Lilongwe.</p>
        <p><strong>Phone / WhatsApp:</strong> +265 881 51 58 75</p>
        <p><strong>Opening:</strong> 24HRS</p>

        <a
          className="primaryBtn"
          href="https://www.google.com/maps/search/?api=1&query=Mthunzi-Wathu%20Private%20Clinic%20Area%2025C%20Lilongwe%20Malawi"
          target="_blank"
          rel="noreferrer"
        >
          Get Directions
        </a>
      </div>

      <iframe
        title="Mthunzi-Wathu Clinic Map"
        src="https://www.google.com/maps?q=Mthunzi-Wathu%20Private%20Clinic%20Area%2025C%20Lilongwe%20Malawi&output=embed"
      ></iframe>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>MTHUNZI-WATHU PVT CLINIC</h2>
        <p>Medical Doctor Clinic in Area-25C Housing, Lilongwe.</p>
      </div>

      <div>
        <h3>#Stay Healthy • Health is Wealth</h3>
        <p>Designed by BlueBite Tech Innovations</p>
      </div>
    </footer>
  );
}
