import { useLanguage } from "../context/LanguageContext.jsx";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} {t.footer.text}</p>
      </div>
    </footer>
  );
}
