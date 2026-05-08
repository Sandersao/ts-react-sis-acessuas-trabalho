import { useEffect, useState, type ReactNode } from "react";
import type { ProfissionalResponse } from "@src/feature/profissional/dto/profissional";
import { makeProfissionalService } from "@src/feature/profissional/service/profissional.service";
import type { GrupoResponse } from "@src/feature/grupo/dto/grupo-listar.dto";

type ProfissionalListaProps = {
  grupo?: GrupoResponse;
  acaoList?: (p: ProfissionalResponse) => ReactNode;
};

const profissionalService = makeProfissionalService();

function ProfissionalLista({
  grupo,
  acaoList,
}: Readonly<ProfissionalListaProps>) {
  const [profissionalList, setProfissionalList] = useState<
    ProfissionalResponse[]
  >([]);

  useEffect(() => {
    if (grupo?.coordenadorId === undefined) {
      return;
    }
    if (grupo?.tecnicoNivelMedioId === undefined) {
      return;
    }
    if (grupo?.tecnicoNivelSuperiorId === undefined) {
      return;
    }
    profissionalService
      .listar({
        corpoTecnico: {
          coordenadorId: grupo.coordenadorId,
          tecnicoNivelMedioId: grupo.tecnicoNivelMedioId,
          tecnicoNivelSuperiorId: grupo.tecnicoNivelSuperiorId,
        },
      })
      .then((pl) => setProfissionalList(pl));
  }, [
    grupo?.coordenadorId,
    grupo?.tecnicoNivelMedioId,
    grupo?.tecnicoNivelSuperiorId,
  ]);
  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Nome</th>
          <th>Formação</th>
          <th>Vinculo</th>
          {acaoList && <th className="actions"></th>}
        </tr>
      </thead>
      <tbody>
        {profissionalList.length === 0 && (
          <tr>
            <td colSpan={4}>Sem profissionais a listar</td>
          </tr>
        )}
        {profissionalList.length >0 && profissionalList.map((profissional) => (
          <tr key={profissional.id}>
            <td>{profissional.id}</td>
            <td>{profissional.nome}</td>
            <td>{profissional.formacao}</td>
            <td>{profissional.vinculo?.vinculoTipo}</td>
            {acaoList && <th className="actions">{acaoList?.(profissional)}</th>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProfissionalLista;
