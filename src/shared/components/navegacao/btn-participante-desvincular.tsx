import type { ParticipanteResponse } from "@src/feature/participante/dto/participante.listar.dto";
import type { Dispatch, SetStateAction } from "react";

type BtnParticipanteDesvincularProps = {
  setParticipanteList: Dispatch<SetStateAction<ParticipanteResponse[]>>;
  participante: ParticipanteResponse;
};

export default function BtnParticipanteDesvincular({
  setParticipanteList,
  participante,
}: Readonly<BtnParticipanteDesvincularProps>) {
  return (
    <button
      onClick={() =>
        setParticipanteList((participanteList) =>
          participanteList.filter((p) => p.id !== participante.id)
        )
      } className="button-secondary"
    >
      Desvincular
    </button>
  );
}
