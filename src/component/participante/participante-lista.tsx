import { type ReactNode } from "react";
import { toLocalDate } from "../../common/function/to-locale-date";
import type { ParticipanteResponse } from "../../service/participante/participante.response";

type ParticipanteListaProps = {
  participanteList: ParticipanteResponse[];
  acaoList?: (p: ParticipanteResponse) => ReactNode;
};

function ParticipanteLista({
  participanteList,
  acaoList,
}: Readonly<ParticipanteListaProps>) {
  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Nome</th>
          <th>Nascimento</th>
          {acaoList && <th className="actions"></th>}
        </tr>
      </thead>
      <tbody>
        {participanteList.length === 0 && (
          <tr>
            <td colSpan={4}>Sem participantes a listar</td>
          </tr>
        )}
        {participanteList.length > 0 &&
          participanteList.map((participante) => (
            <tr key={participante.id}>
              <td>{participante.id}</td>
              <td>{participante.nome}</td>
              <td>{toLocalDate(participante.nascimentoData) ?? "--"}</td>
              {acaoList && <td>{acaoList(participante)}</td>}
            </tr>
          ))}
      </tbody>
    </table>
  );
}

export default ParticipanteLista;
