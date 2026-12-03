import {StrictMode, lazy, Suspense} from "react";
import {createRoot} from "react-dom/client";
import {HashRouter, Routes, Route, NavLink} from "react-router";
import "./styles.css";
import Drill from "./pages/Drill";

const Exam = lazy(() => import("./pages/Exam")); // el examen se carga solo al abrirlo

const tab = ({isActive}: {isActive: boolean}) => `px-3 py-1.5 rounded-lg ${isActive ? "bg-ink text-bg" : "text-mut hover:text-ink"}`;

function App() {
  return (
    <div className="max-w-[1240px] mx-auto px-4 pb-16">
      <header className="flex flex-wrap items-center justify-between gap-3 py-4 mb-4 border-b border-line">
        <b className="text-lg">TOEFL ITP · meta 450</b>
        <nav className="flex gap-1 text-[15px]">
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
