import { NavLink, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Doctors from "./pages/Doctors.jsx";
import DoctorDetails from "./pages/DoctorDetails.jsx";
import Departments from "./pages/Departments.jsx";
import Book from "./pages/Book.jsx";
import MyAppointments from "./pages/MyAppointments.jsx";
import Admin from "./pages/Admin.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

const links = [
  ["/", "Home"],
  ["/doctors", "Doctors"],
  ["/departments", "Departments"],
  ["/book", "Book Appointment"],
  ["/appointments", "My Appointments"],
  ["/about", "About"],
  ["/contact", "Contact"],
  ["/admin", "Admin"],
];

export default function App() {
  return (
    <>
      <header className="header">
        <div className="brand">
          <span className="logo">+</span> CareWell Hospital
        </div>
        <nav>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:id" element={<DoctorDetails />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/book" element={<Book />} />
          <Route path="/appointments" element={<MyAppointments />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      <footer className="footer">CareWell Hospital · Fictional demo project</footer>
    </>
  );
}
const broken = (