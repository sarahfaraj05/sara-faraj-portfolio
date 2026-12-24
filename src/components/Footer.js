import { profile } from "../data";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <h2>Let’s work together</h2>
      <div>
        <a href={`mailto:${profile.email}`}>Email</a>
        <a href={profile.github}>GitHub</a>
        <a href={profile.linkedin}>LinkedIn</a>
      </div>
    </footer>
  );
}