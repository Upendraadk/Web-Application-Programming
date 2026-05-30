import { NavLink, Routes, Route } from "react-router-dom";

function HomePage() { return <p>Welcome to the Home page.</p>; }
function AboutPage() { return <p>This is the About page.</p>; }
function ContactPage() { return <p>Contact: example@example.com</p>; }

function Q4() {
  return (
    <section>
      <h2>React Router</h2>
      <nav>
        <NavLink
          to="/home"
          className={({ isActive }) =>
            isActive ? "nav-link nav-link-active" : "nav-link"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "nav-link nav-link-active" : "nav-link"
          }
        >
          About
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "nav-link nav-link-active" : "nav-link"
          }
        >
          Contact
        </NavLink>
      </nav>
      <div style={{ border: "1px solid #aaa", padding: "5px", minHeight: "40px" }}>
        <Routes>
          <Route path="/home" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
    </section>
  );
}

export default Q4;