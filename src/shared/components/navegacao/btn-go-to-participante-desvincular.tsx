import type { ParticipanteResponse } from "@src/feature/participante/dto/participante.listar.dto";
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
