import { useState, type Dispatch, type SetStateAction } from "react";
import { InputCpf } from "../common/inputs/input-cpf";
import { InputNome } from "../common/inputs/input-nome";
import { InputPisNis } from "../common/inputs/input-pis-nis";
import { makeParticipanteService } from "../../service/participante/participante.service";
import type { ParticipanteResponse } from "../../service/participante/participante.response";

type ParticipantePesquisaProps = {
  onPesquisar: () => void;
  setParticipanteList: Dispatch<SetStateAction<ParticipanteResponse[]>>;
};

const participanteService = makeParticipanteService();

/** @todo Avaliar a possibilidade de incubir o backend de fazer a criação dos dados de vnculo de participante */
export function ParticipantePesquisa({
  onPesquisar,
  setParticipanteList,
}: Readonly<ParticipantePesquisaProps>) {
  const [nome, setNome] = useState<string>();
  const [cpf, setCpf] = useState<string>();
  const [pisNis, setPisNis] = useState<string>();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = Object.fromEntries(
          new FormData(e.currentTarget).entries()
        ) as { [name: string]: string };
        participanteService
          .listar({
            nome: data.nome,
            cpf: data.cpf,
            pisNis: data.pisNis,
          })
          .then((pl) => setParticipanteList(pl));
      }}
    >
      <InputNome
        value={nome}
        onInput={(e) => setNome((e.target as HTMLInputElement).value)}
      />
      <InputCpf
        value={cpf}
        onInput={(e) => setCpf((e.target as HTMLInputElement).value)}
      />
      <InputPisNis
        value={pisNis}
        onInput={(e) => setPisNis((e.target as HTMLInputElement).value)}
      />
      <button onClick={() => onPesquisar?.()}>Pesquisar</button>
    </form>
  );
}
