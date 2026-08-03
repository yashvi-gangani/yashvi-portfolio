import { profile } from "../data/content";

export function Footer() {
  return (
    <footer className="footer">
      <p>Designed & Developed by {profile.name}. </p>
      <p>© {new Date().getFullYear()} All Rights Reserved</p>
    </footer>
  );
}
