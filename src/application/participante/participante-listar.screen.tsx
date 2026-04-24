import { useState } from "react";
import ParticipanteLista from "../../component/participante/participante-lista";
import { ParticipantePesquisa } from "../../component/participante/participante-pesquisa";
import type { ParticipanteResponse } from "../../service/participante/participante.response";

export default function ParticipanteListarScreen() {
  const [participanteList, setParticipanteList] = useState<
    ParticipanteResponse[]
  >([]);
  return (
    <>
      <h1 className="titulo">Participante listar</h1>
      <ParticipantePesquisa
        onPesquisar={() => {}}
        setParticipanteList={setParticipanteList}
      />
      <ParticipanteLista participanteList={participanteList} />
    </>
  );
}
