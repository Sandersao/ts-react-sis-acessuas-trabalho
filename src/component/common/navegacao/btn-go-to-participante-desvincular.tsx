import { Link } from "react-router-dom";
import type { ParticipanteResponse } from "../../../common/interface/participante";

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
