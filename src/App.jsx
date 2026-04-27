import { useEffect, useState } from "react";
import doctorPhoto from "./assets/dr-chinomba.jpg";

const whatsappNumber = "265881515875";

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
    description:
      "Supportive care for mothers, babies, children, and families.",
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
  {
    name: "Nursing Team",
    role: "Patient Care Support",
    icon: "👩‍⚕️",
  },
  {
    name: "Laboratory Team",
    role: "Diagnostics & Testing",
    icon: "🧪",
  },
  {
    name: "Reception Team",
    role: "Bookings & Enquiries",
    icon: "👥",
  },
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
      subtitle:
        "Contact the clinic anytime through WhatsApp for booking and patient support.",
      icon: "🚑",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((current) => (current + 1) % slides.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  function goTo(newPage) {
    setPage(newPage);
    window.scrollTo(0, 0);
  }

  function openService(service) {
    setSelectedService(service);
    goTo("serviceDetails");
  }

  return (
    <>
      <style>{css}</style>

      <div className="site">
        <TopBar />

        <Header goTo={goTo} openService={openService} />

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

        {page === "serviceDetails" && (
          <ServiceDetails service={selectedService} goTo={goTo} />
        )}

        {page === "departments" && (
          <DepartmentsPage
            selectedDept={selectedDept}
            setSelectedDept={setSelectedDept}
          />
        )}

        {page === "booking" && <BookingPage />}

        {page === "contact" && <ContactPage />}

        <Footer />

        <a
          className="floatingWhatsapp"
          href={`https://wa.me/${whatsappNumber}?text=Hello%20Mthunzi-Wathu%20Pvt%20Clinic,%20I%20would%20like%20to%20make%20an%20enquiry.`}
          target="_blank"
          rel="noreferrer"
        >
          ☎
        </a>
      </div>
    </>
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
        <h2 className="centerTitle">
          See What Mthunzi-Wathu Provides for Your Health
        </h2>

        <div className="featuresGrid">
          <Feature
            icon="🩺"
            title="General Consultation"
            text="Professional consultation and patient assessment."
          />
          <Feature
            icon="🖥️"
            title="Ultrasound Scan"
            text="Ultrasound services available through booking."
          />
          <Feature
            icon="🚑"
            title="24HRS Enquiries"
            text="Patients can contact the clinic anytime."
          />
          <Feature
            icon="💊"
            title="Pharmacy Support"
            text="Medication guidance and prescription support."
          />
          <Feature
            icon="🧪"
            title="Laboratory Support"
            text="Testing and diagnostic assistance."
          />
          <Feature
            icon="📍"
            title="Easy Location"
            text="Located in Area-25C Housing, Lilongwe."
          />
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

          <p>
            Patients can contact the clinic for more information or book an
            appointment directly through WhatsApp.
          </p>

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
            className={
              selectedDept.name === dept.name
                ? "departmentCard activeDepartmentCard"
                : "departmentCard"
            }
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
          <p>
            This department supports the clinic in delivering organized,
            professional, and patient-centered healthcare services. More detailed
            information will be added once the clinic provides final department
            descriptions.
          </p>
        </div>
      </div>
    </section>
  );
}

function BookingPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    age: "",
    service: "",
    date: "",
    nextOfKin: "",
    relationship: "",
    message: "",
  });

  function updateForm(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submitBooking(e) {
    e.preventDefault();

    const text = `
Hello Mthunzi-Wathu Pvt Clinic, I would like to request an appointment.

PATIENT INFORMATION
Name: ${form.name}
Phone: ${form.phone}
Age: ${form.age}
Service Needed: ${form.service}
Preferred Date: ${form.date}

NEXT OF KIN
Name: ${form.nextOfKin}
Relationship: ${form.relationship}

Message / Reason for Visit:
${form.message}
`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  }

  return (
    <section className="bookingPage">
      <div className="bookingLeft">
        <p className="label">Request Appointment</p>
        <h2>Book an Appointment</h2>
        <p>
          Fill in the patient details below. When submitted, the booking
          information will be sent directly to the doctor’s WhatsApp.
        </p>

        <div className="hours">
          <h3>Opening Hours</h3>
          <p>
            <span>Monday - Sunday</span>
            <b>24HRS</b>
          </p>
          <p>
            <span>Enquiries</span>
            <b>Available</b>
          </p>
          <p>
            <span>WhatsApp</span>
            <b>Active</b>
          </p>
        </div>
      </div>

      <form className="appointmentForm" onSubmit={submitBooking}>
        <h3>Patient Information</h3>

        <input
          name="name"
          placeholder="Patient Full Name"
          onChange={updateForm}
          required
        />
        <input
          name="phone"
          placeholder="Phone Number"
          onChange={updateForm}
          required
        />
        <input name="age" placeholder="Age" onChange={updateForm} required />

        <select name="service" onChange={updateForm} required>
          <option value="">Select Service</option>
          {services.map((service) => (
            <option key={service.title} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>

        <input type="date" name="date" onChange={updateForm} required />

        <h3>Next of Kin Information</h3>

        <input
          name="nextOfKin"
          placeholder="Next of Kin Name"
          onChange={updateForm}
        />
        <input
          name="relationship"
          placeholder="Relationship"
          onChange={updateForm}
        />

        <textarea
          name="message"
          placeholder="Reason for visit / message"
          onChange={updateForm}
        ></textarea>

        <button type="submit">Send Booking to WhatsApp</button>
      </form>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="contactPage">
      <div>
        <h2>Contact & Location</h2>
        <p>
          <strong>Location:</strong> Area-25C Housing, 300m North of Nazarene
          Theo-College, Lilongwe.
        </p>
        <p>
          <strong>Phone / WhatsApp:</strong> +265 881 51 58 75
        </p>
        <p>
          <strong>Opening:</strong> 24HRS
        </p>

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

const css = `
* {
  box-sizing: border-box;
}

html,
body,
#root {
  width: 100%;
  min-height: 100%;
  margin: 0;
  padding: 0;
}

body {
  overflow-x: hidden;
  background: #f5f8fc;
}

.site {
  width: 100%;
  min-height: 100vh;
  font-family: Arial, sans-serif;
  color: #071f45;
  background: #f5f8fc;
}

.topbar {
  background: #071f45;
  color: white;
  padding: 8px 7%;
  display: flex;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  font-size: 14px;
  font-weight: 700;
}

.topbar a {
  color: white;
  text-decoration: none;
  font-weight: 700;
}

.topbar a:hover {
  text-decoration: underline;
}

.header {
  background: white;
  padding: 12px 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
  box-shadow: 0 10px 30px rgba(7, 31, 69, 0.08);
  position: sticky;
  top: 0;
  z-index: 100;
}

.brandArea {
  display: flex;
  align-items: center;
  gap: 14px;
  cursor: pointer;
  flex-shrink: 0;
}

.clinicLogo {
  width: 50px;
  height: 50px;
  background: #e31335;
  color: white;
  border-radius: 14px;
  display: grid;
  place-items: center;
  font-size: 28px;
}

.brandText h1 {
  margin: 0;
  font-size: 18px;
  line-height: 1;
  white-space: nowrap;
}

.brandText h2 {
  margin: 4px 0 0;
  font-size: 16px;
  color: #e31335;
  line-height: 1;
  white-space: nowrap;
}

.doctorSmall {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #eef4ff;
  padding: 7px 12px;
  border-radius: 999px;
}

.doctorSmall img {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
}

.doctorSmall strong {
  font-size: 12px;
  display: block;
}

.doctorSmall small {
  font-size: 11px;
  color: #64748b;
}

.nav {
  display: flex;
  gap: 18px;
  align-items: center;
  justify-content: center;
  flex-wrap: nowrap;
}

.nav button {
  border: none;
  background: none;
  color: #071f45;
  font-weight: 900;
  font-size: 15px;
  cursor: pointer;
  white-space: nowrap;
}

.dropdown {
  position: relative;
}

.dropdownMenu {
  position: absolute;
  top: 32px;
  left: 0;
  width: 245px;
  background: white;
  box-shadow: 0 18px 40px rgba(0,0,0,0.15);
  border-radius: 12px;
  overflow: hidden;
  z-index: 200;
}

.dropdownMenu button {
  display: block;
  width: 100%;
  text-align: left;
  padding: 14px 16px;
  border-bottom: 1px solid #e2e8f0;
}

.bookBtn,
.primaryBtn {
  background: #0b4ea2;
  color: white;
  border: none;
  padding: 13px 20px;
  border-radius: 8px;
  font-weight: 900;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  flex-shrink: 0;
}

.sliderHero {
  min-height: 530px;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #ffffff, #eaf4ff);
}

.slideText {
  padding: 85px 7%;
}

.badge {
  display: inline-block;
  background: #eaf2ff;
  padding: 10px 18px;
  border-radius: 999px;
  font-weight: 900;
}

.slideText h1 {
  font-size: 58px;
  line-height: 1.05;
  margin: 25px 0;
  color: #071f45;
}

.slideText p {
  color: #405571;
  font-size: 18px;
  line-height: 1.8;
}

.slideVisual {
  background: #0b4ea2;
  display: grid;
  place-items: center;
}

.medicalShape {
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: white;
  display: grid;
  place-items: center;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}

.medicalShape span {
  font-size: 90px;
}

.heroButtons {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 25px;
}

.whatsappBtn {
  background: #16a34a;
  color: white;
  padding: 13px 20px;
  border-radius: 8px;
  font-weight: 900;
  text-decoration: none;
}

.dots {
  position: absolute;
  bottom: 22px;
  left: 7%;
  display: flex;
  gap: 10px;
}

.dots button {
  width: 13px;
  height: 13px;
  border-radius: 50%;
  border: none;
  background: #cbd5e1;
}

.dots .activeDot {
  background: #e31335;
}

.homeIntro,
.teamSection,
.section,
.featuresSection,
.pageSection {
  padding: 75px 7%;
}

.homeIntro {
  display: grid;
  grid-template-columns: 1.3fr 0.7fr;
  gap: 35px;
  background: white;
}

.homeIntro h2 {
  font-size: 38px;
}

.homeIntro p {
  color: #405571;
  line-height: 1.8;
  font-size: 17px;
}

.introCard {
  background: #071f45;
  color: white;
  padding: 30px;
  border-radius: 22px;
}

.label,
.pageTitle p,
.center {
  color: #e31335;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.center {
  text-align: center;
}

.centerTitle {
  text-align: center;
  font-size: 40px;
  color: #071f45;
  margin-top: 8px;
}

.teamSection {
  background: #f8fbff;
}

.teamGrid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  margin-top: 35px;
}

.teamCard {
  background: white;
  border-radius: 18px;
  padding: 26px;
  text-align: center;
  box-shadow: 0 14px 35px rgba(7,31,69,0.08);
  border: 1px solid #e2e8f0;
}

.teamCard img,
.teamPlaceholder {
  width: 130px;
  height: 130px;
  border-radius: 50%;
  margin: 0 auto 18px;
  object-fit: cover;
  background: #eaf2ff;
  display: grid;
  place-items: center;
  font-size: 54px;
}

.teamCard h3 {
  margin: 0;
  color: #071f45;
}

.teamCard p {
  color: #64748b;
  font-weight: 700;
}

.section {
  background: white;
}

.featuresSection {
  background: #ffffff;
}

.featuresGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 34px;
  margin-top: 45px;
}

.featureItem {
  display: flex;
  gap: 20px;
  align-items: flex-start;
  background: #ffffff;
  padding: 22px;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 12px 30px rgba(7,31,69,0.06);
}

.featureIcon {
  font-size: 44px;
  color: #0b4ea2;
}

.featureItem h3 {
  margin: 0 0 8px;
  color: #071f45;
}

.featureItem p {
  margin: 0;
  color: #405571;
  line-height: 1.7;
}

.reveal {
  animation: fadeUp 0.9s ease both;
}

.popCard {
  animation: popUp linear both;
  animation-timeline: view();
  animation-range: entry 0% cover 35%;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes popUp {
  from {
    opacity: 0;
    transform: translateY(45px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.pageTitle {
  text-align: center;
  margin-bottom: 35px;
}

.pageTitle h2 {
  font-size: 40px;
  color: #071f45;
}

.serviceGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.serviceCard {
  background: white;
  padding: 30px;
  border-radius: 22px;
  box-shadow: 0 14px 35px rgba(7,31,69,0.08);
  border: 1px solid #e2e8f0;
  cursor: pointer;
}

.serviceIcon {
  width: 64px;
  height: 64px;
  background: #eaf2ff;
  border-radius: 18px;
  display: grid;
  place-items: center;
  font-size: 30px;
}

.serviceCard p {
  color: #405571;
  line-height: 1.7;
}

.serviceCard button {
  background: #0b4ea2;
  color: white;
  border: none;
  padding: 11px 16px;
  border-radius: 8px;
  font-weight: 900;
}

.doctorProfile,
.detailsPage {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 35px;
  background: white;
  padding: 35px;
  border-radius: 24px;
  box-shadow: 0 14px 35px rgba(7,31,69,0.08);
}

.doctorProfile img {
  width: 100%;
  border-radius: 22px;
}

.doctorProfile p,
.detailsPage p {
  color: #405571;
  line-height: 1.8;
}

.backBtn {
  background: #eaf2ff;
  border: none;
  padding: 12px 16px;
  border-radius: 8px;
  font-weight: 900;
}

.bigIcon {
  font-size: 70px;
  display: block;
  margin: 25px 0;
}

.detailsBox {
  background: #071f45;
  color: white;
  padding: 35px;
  border-radius: 22px;
}

.detailsBox p {
  color: #dbeafe;
}

.departmentCardsGrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.departmentCard {
  background: white;
  padding: 30px;
  border-radius: 22px;
  box-shadow: 0 14px 35px rgba(7,31,69,0.08);
  border: 1px solid #e2e8f0;
  cursor: pointer;
  transition: 0.3s ease;
}

.departmentCard:hover {
  transform: translateY(-8px);
  border-color: #0b4ea2;
}

.activeDepartmentCard {
  border: 2px solid #0b4ea2;
  background: #eef6ff;
}

.departmentIcon {
  width: 64px;
  height: 64px;
  background: #eaf2ff;
  border-radius: 18px;
  display: grid;
  place-items: center;
  font-size: 30px;
  margin-bottom: 18px;
}

.departmentCard h3 {
  color: #071f45;
  margin-bottom: 10px;
}

.departmentCard p {
  color: #405571;
  line-height: 1.7;
}

.departmentCard button {
  background: #0b4ea2;
  color: white;
  border: none;
  padding: 11px 16px;
  border-radius: 8px;
  font-weight: 900;
  margin-top: 10px;
}

.departmentDetailsBox {
  margin-top: 35px;
  background: #071f45;
  color: white;
  padding: 40px;
  border-radius: 24px;
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 25px;
}

.departmentDetailsBox h2 {
  margin-top: 0;
}

.departmentDetailsBox p {
  color: #dbeafe;
  line-height: 1.8;
}

.bookingPage {
  padding: 75px 7%;
  background: #eef6ff;
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 35px;
}

.bookingLeft h2 {
  font-size: 42px;
}

.bookingLeft p {
  color: #405571;
  line-height: 1.8;
}

.hours {
  background: white;
  padding: 25px;
  border-radius: 20px;
}

.hours p {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #e2e8f0;
  padding: 12px 0;
}

.appointmentForm {
  background: white;
  padding: 35px;
  border-radius: 24px;
  display: grid;
  gap: 16px;
  box-shadow: 0 16px 40px rgba(7,31,69,0.1);
}

.appointmentForm input,
.appointmentForm select,
.appointmentForm textarea {
  padding: 15px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  font-size: 15px;
}

.appointmentForm textarea {
  min-height: 120px;
}

.appointmentForm button {
  background: #e31335;
  color: white;
  padding: 16px;
  border: none;
  border-radius: 10px;
  font-weight: 900;
  font-size: 16px;
  cursor: pointer;
}

.contactPage {
  padding: 75px 7%;
  background: white;
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 35px;
}

.contactPage div {
  background: #071f45;
  color: white;
  padding: 35px;
  border-radius: 22px;
}

.contactPage p {
  color: #dbeafe;
  line-height: 1.8;
}

.contactPage iframe {
  width: 100%;
  height: 330px;
  border: none;
  border-radius: 22px;
}

.footer {
  background: #071f45;
  color: white;
  padding: 35px 7%;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}

.floatingWhatsapp {
  position: fixed;
  right: 26px;
  bottom: 26px;
  background: #16a34a;
  color: white;
  width: 62px;
  height: 62px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: 30px;
  text-decoration: none;
  z-index: 300;
}

@media (max-width: 1100px) {
  .header {
    flex-wrap: wrap;
  }

  .nav {
    order: 3;
    width: 100%;
    justify-content: center;
  }

  .teamGrid,
  .featuresGrid,
  .departmentCardsGrid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 800px) {
  .brandArea {
    flex-direction: column;
    text-align: center;
  }

  .nav {
    flex-direction: column;
  }

  .sliderHero,
  .homeIntro,
  .serviceGrid,
  .doctorProfile,
  .detailsPage,
  .bookingPage,
  .contactPage,
  .teamGrid,
  .featuresGrid,
  .departmentCardsGrid,
  .departmentDetailsBox {
    grid-template-columns: 1fr;
  }

  .slideText h1 {
    font-size: 40px;
  }

  .doctorSmall {
    display: none;
  }
}
`;