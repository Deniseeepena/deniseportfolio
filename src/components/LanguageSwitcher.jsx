import { useLanguage } from "../context/LanguageContext.jsx";

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="lang-switch" role="group" aria-label="Language">
      <button
        type="button"
        className={lang === "en" ? "active" : ""}
        onClick={() => setLang("en")}
      >
        EN
      </button>
      <button
        type="button"
        className={lang === "nl" ? "active" : ""}
        onClick={() => setLang("nl")}
      >
        NL
      </button>
    </div>
  );
}
