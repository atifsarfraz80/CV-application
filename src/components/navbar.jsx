import "../styles/navbar.css";

export default function NavBar({ onOpenModal }) {
  return (
    <nav className="navBar">
      <h1>My Resume Maker</h1>
      <button onClick={onOpenModal}>+ Make Resume</button>
    </nav>
  );
}
