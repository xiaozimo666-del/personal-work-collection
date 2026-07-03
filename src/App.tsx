import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { LanguageProvider, useLanguage } from "./components/LanguageProvider";
import { ScrollToTop } from "./components/ScrollToTop";
import { HomePage } from "./pages/HomePage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";

function AppShell() {
  const { locale } = useLanguage();

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <div className="app-shell">
        <Header locale={locale} />
        <main>
          <Routes>
            <Route path="/" element={<HomePage locale={locale} />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage locale={locale} />} />
            <Route path="*" element={<ProjectDetailPage locale={locale} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
