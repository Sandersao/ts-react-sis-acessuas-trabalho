import { useEffect, useState } from "react";
import type { GrupoResponse } from "../../common/interface/grupo";
import type { ProfissionalResponse } from "../../common/interface/profissional";
import { makeProfissionalService } from "../../service/profissional.service";

type ProfissionalListaProps = { grupo?: GrupoResponse };

const profissionalService = makeProfissionalService();

function ProfissionalLista({ grupo }: Readonly<ProfissionalListaProps>) {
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
        </tr>
      </thead>
      <tbody>
        {profissionalList.map((profissional) => (
          <tr key={profissional.id}>
            <td>{profissional.id}</td>
            <td>{profissional.nome}</td>
            <td>{profissional.formacao}</td>
            <td>{profissional.vinculo}</td>
            <td>{/* Acho que essa tabela não contará com ações */}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProfissionalLista;
