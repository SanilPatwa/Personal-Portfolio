export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="wrap">
      <div>
        <span className="signature">Sanil.</span> | Operational Full-Stack Developer.
      </div>
      <div>© {year} | Indore, IN.</div>
    </footer>
  );
}
