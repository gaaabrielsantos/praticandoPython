import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { conditionalsExercises } from "../data/exercises/conditionals";
import { condicionais } from "../data/subjects";
import { progressStorage } from "../progress/localStorageProgressStorage";
import { escolherProximoExercicio } from "../progress/progressLogic";
import type { Dificuldade, ProgressoExercicio } from "../types/domain";

const DIFFICULTIES: Dificuldade[] = ["facil", "medio", "dificil"];

export function PracticeRoute() {
  const { materiaId, dificuldade } = useParams();
  const navigate = useNavigate();
  const [carregando, setCarregando] = useState(true);
  const [concluida, setConcluida] = useState(false);
  const [mensagemErro, setMensagemErro] = useState<string | null>(null);
  const [avisoStorage, setAvisoStorage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function selectNext(): Promise<void> {
      if (materiaId !== condicionais.id) {
        setMensagemErro("Esta matéria ainda não está disponível.");
        setCarregando(false);
        return;
      }
      if (
        typeof dificuldade !== "string" ||
        !DIFFICULTIES.some((item) => item === dificuldade)
      ) {
        setMensagemErro("A dificuldade informada não é válida.");
        setCarregando(false);
        return;
      }

      let progressos: ProgressoExercicio[] = [];
      try {
        progressos = await progressStorage.carregarProgressos();
      } catch (error) {
        if (active) {
          setAvisoStorage(
            error instanceof Error
              ? error.message
              : "Não foi possível carregar o progresso local.",
          );
        }
      }
      if (!active) {
        return;
      }

      const exercicios = conditionalsExercises.filter(
        (exercicio) =>
          exercicio.materiaId === materiaId &&
          exercicio.dificuldade === dificuldade,
      );
      const selecao = escolherProximoExercicio(exercicios, progressos);
      if (selecao.tipo === "exercicio") {
        navigate(`/exercicio/${selecao.exercicio.id}`, { replace: true });
      } else if (selecao.tipo === "concluida") {
        setConcluida(true);
      } else {
        setMensagemErro("Não há exercícios cadastrados para essa seleção.");
      }
      setCarregando(false);
    }

    void selectNext();
    return () => {
      active = false;
    };
  }, [dificuldade, materiaId, navigate]);

  if (carregando) {
    return <main className="route-message" aria-live="polite">Carregando exercício...</main>;
  }

  if (concluida) {
    const exercicioInicial = conditionalsExercises.find(
      (exercicio) =>
        exercicio.materiaId === materiaId &&
        exercicio.dificuldade === dificuldade,
    );
    return (
      <main className="route-message">
        <h1>Matéria/dificuldade concluída</h1>
        <p>Você acertou todos os exercícios deste nível.</p>
        {avisoStorage && <p className="storage-warning" role="status">{avisoStorage}</p>}
        {exercicioInicial && (
          <Link to={`/exercicio/${exercicioInicial.id}`}>
            Voltar a um exercício
          </Link>
        )}
      </main>
    );
  }

  return (
    <main className="route-message">
      <h1>Não foi possível iniciar a prática</h1>
      <p role="alert">{mensagemErro}</p>
      {avisoStorage && <p className="storage-warning" role="status">{avisoStorage}</p>}
      <Link to="/">Voltar ao início</Link>
    </main>
  );
}
