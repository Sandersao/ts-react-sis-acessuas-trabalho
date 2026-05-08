import type { GrupoResponse } from "@src/common/interface/grupo";
import BtnGoToGrupoGerenciar from "@src/shared/components/navegacao/btn-go-to-grupo-gerenciar";

type GrupoListarRowProps = { grupo: GrupoResponse };

function GrupoListaRow({ grupo }: Readonly<GrupoListarRowProps>) {
  return (
    <tr key={grupo.id}>
      <td>{grupo.id}</td>
      <td>{grupo.nome}</td>
      <td>{grupo.estagioId || "Sem estado"}</td>
      <td>{/** @todo Implement CRAS id/name */}</td>
      <td>
        <BtnGoToGrupoGerenciar id={grupo.id} />
      </td>
    </tr>
  );
}

type GrupoListaProps = { grupoList: GrupoResponse[], emptyLabel?: string };

function GrupoLista({ grupoList, emptyLabel }: Readonly<GrupoListaProps>) {
  return (
    <>
      <h1 className="titulo">Listagem de grupo</h1>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Nome</th>
            <th>Estado</th>
            <th>CRAS</th>
            <th className="actions"></th>
          </tr>
        </thead>
        <tbody>
          {grupoList.length === 0 && (
            <tr><td colSpan={5}>{emptyLabel ?? 'Sem registros de grupo'}</td></tr>
          )}
          {grupoList.length > 0 &&
            grupoList.map((grupo) => {
              return <GrupoListaRow key={grupo.id} grupo={grupo} />;
            })}
        </tbody>
      </table>
    </>
  );
}

export default GrupoLista;
