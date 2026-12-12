import { profile } from "../data/profile";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      &copy; {new Date().getFullYear()} {profile.name}
    </footer>
  );
}
