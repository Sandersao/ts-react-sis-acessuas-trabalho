import type { ParticipanteResponse } from "@src/feature/participante/dto/participante.listar.dto";
import type { Dispatch, SetStateAction } from "react";

type BtnParticipanteVincularProps = {
  setParticipanteList: Dispatch<SetStateAction<ParticipanteResponse[]>>;
  participante: ParticipanteResponse;
};

export default function BtnParticipanteVincular({
  setParticipanteList,
  participante,
}: Readonly<BtnParticipanteVincularProps>) {
  return (
    <button
      onClick={() =>
        setParticipanteList((participanteList) => {
          if (participanteList.some((p) => p.id === participante.id)) {
            return participanteList;
          }
          return [...(participanteList ?? []), participante];
        })
      }
      className="button-primary"
    >
      Vincular
    </button>
  );
}
