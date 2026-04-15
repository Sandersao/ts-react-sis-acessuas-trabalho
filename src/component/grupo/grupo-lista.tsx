import type { GrupoResponse } from "../../common/interface/grupo";
import BtnGoToGrupoGerenciar from "../common/navegacao/btn-go-to-grupo-gerenciar";

type GrupoListarRowProps = { grupo: GrupoResponse };

function GrupoListaRow({ grupo }: Readonly<GrupoListarRowProps>) {
  return (
    <tr key={grupo.id}>
      <td>{grupo.id}</td>
      <td>{grupo.nome}</td>
      <td>{grupo.estagioId || "Sem estado"}</td>
      <td>
        {grupo?.cras?.id}/{grupo?.cras?.nome}
      </td>
      <td>
        <BtnGoToGrupoGerenciar id={grupo.id} />
      </td>
    </tr>
  );
}

type GrupoListaProps = { grupoList: GrupoResponse[] };

function GrupoLista({ grupoList }: Readonly<GrupoListaProps>) {
  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Nome</th>
          <th>Estado</th>
          <th>CRAS</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {(grupoList ?? []).map((grupo) => {
          return <GrupoListaRow key={grupo.id} grupo={grupo} />;
        })}
      </tbody>
    </table>
  );
}

export default GrupoLista;
