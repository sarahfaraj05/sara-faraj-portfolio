import { profile } from "../data";

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="logo">{profile.name}<span>.</span></a>
      <div className="links">
        <a href="#projects">Projects</a>
        <a href="#about">Experience</a>
        <a href="#contact" className="nav-btn">Contact me</a>
      </div>
    </nav>
  );
}