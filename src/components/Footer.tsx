export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>&copy; {currentYear} Haotian Luo. All rights reserved.</p>
    </footer>
  );
}
