import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import { initializePythonRunner } from "./python/pythonRunner";

const RunnerPage = import.meta.env.DEV
  ? lazy(() =>
      import("./dev/RunnerPage").then((module) => ({
        default: module.RunnerPage,
      })),
    )
  : null;
const ExercisePage = lazy(() =>
  import("./pages/ExercisePage").then((module) => ({
    default: module.ExercisePage,
  })),
);
const PracticeRoute = lazy(() =>
  import("./pages/PracticeRoute").then((module) => ({
    default: module.PracticeRoute,
  })),
);

function HomeRoute() {
  return (
    <main className="route-message">
      <h1>Prática de Python</h1>
      <p>Esta etapa disponibiliza a prática provisória de Condicionais.</p>
      <Link to="/praticar/condicionais/facil">
        Começar por Condicionais — Fácil
      </Link>
      {import.meta.env.DEV && (
        <p>
          <Link to="/dev/runner">Abrir runner de desenvolvimento</Link>
        </p>
      )}
    </main>
  );
}

export function App() {
  useEffect(() => {
    void initializePythonRunner();
  }, []);

  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <main className="route-message" role="status">
            Carregando a tela...
          </main>
        }
      >
        <Routes>
          <Route path="/" element={<HomeRoute />} />
          <Route path="/exercicio/:exercicioId" element={<ExercisePage />} />
          <Route
            path="/praticar/:materiaId/:dificuldade"
            element={<PracticeRoute />}
          />
          {RunnerPage && (
            <Route path="/dev/runner" element={<RunnerPage />} />
          )}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
