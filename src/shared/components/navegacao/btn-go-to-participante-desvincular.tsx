import type { ParticipanteResponse } from "@src/service/participante/participante.response";
import { Link } from "react-router-dom";


type BtnGoToParticipanteDesvincularParams = {
  participante: ParticipanteResponse;
};
export default function BtnGoToParticipanteDesvincular({
  participante,
}: Readonly<BtnGoToParticipanteDesvincularParams>) {
  if (participante?.id) {
    return (
      <Link to={`/participante/desvincular/${participante.id}`}>Remover</Link>
    );
  }
}
