import { profile } from "../data";

export default function Hero() {
  return (
    <header className="hero">
      <div>
        <p>{profile.location}</p>
        <h1>{profile.title}</h1>
        <p>{profile.about}</p>
        <a href="#projects" className="btn">View my projects</a>
      </div>
      <img src={process.env.PUBLIC_URL + "/images/sara.jpg"} alt={profile.name} />
    </header>
  );
}