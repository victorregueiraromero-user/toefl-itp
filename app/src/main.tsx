import {StrictMode, lazy, Suspense, useEffect} from "react";
import {createRoot} from "react-dom/client";
import {HashRouter, Routes, Route, NavLink, useLocation} from "react-router";
import "./styles.css";
import Drill from "./pages/Drill";

const Exam = lazy(() => import("./pages/Exam")); // el examen se carga solo al abrirlo

const tab = ({isActive}: {isActive: boolean}) => `py-1.5 border-b-2 ${isActive ? "border-ink text-ink font-bold" : "border-transparent text-mut hover:text-ink"}`;

function App() {
  const {pathname} = useLocation();
  useEffect(() => { document.title = `TOEFL ITP · ${pathname === "/examen" ? "Modo examen" : "Práctica"}` }, [pathname]);
  return (
    <div className="max-w-[1240px] mx-auto px-4 pb-16">
      <header className="flex flex-wrap items-center justify-between gap-3 py-4 mb-6 border-b border-line">
        <p><b className="text-lg">TOEFL ITP</b> <span className="text-sm text-mut">meta 450</span></p>
        <nav className="flex gap-5 text-[0.9375rem]">
          <NavLink to="/" end className={tab}>Práctica</NavLink>
          <NavLink to="/examen" className={tab}>Modo examen</NavLink>
        </nav>
      </header>
      <Suspense fallback={<p className="text-mut">Cargando…</p>}>
        <Routes>
          <Route path="/" element={<Drill />} />
          <Route path="/examen" element={<Exam />} />
        </Routes>
      </Suspense>
    </div>);
}

createRoot(document.getElementById("root")!).render(<StrictMode><HashRouter><App /></HashRouter></StrictMode>);
