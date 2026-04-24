import type { Dispatch, SetStateAction } from "react";
import type { ParticipanteResponse } from "../../../service/participante/participante.response";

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
