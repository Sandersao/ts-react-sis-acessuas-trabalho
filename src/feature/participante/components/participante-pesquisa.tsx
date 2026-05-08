import { useState, type Dispatch, type SetStateAction } from "react";
import { InputCpf } from "@src/shared/components/inputs/input-cpf";
import { InputNome } from "@src/shared/components/inputs/input-nome";
import { InputPisNis } from "@src/shared/components/inputs/input-pis-nis";
import { makeParticipanteService } from "@src/service/participante/participante.service";
import type { ParticipanteResponse } from "@src/service/participante/participante.response";

type ParticipantePesquisaProps = {
  onPesquisar: () => void;
  setParticipanteList: Dispatch<SetStateAction<ParticipanteResponse[]>>;
};

const participanteService = makeParticipanteService();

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
        onChange={(e) => setNome(e.target.value)}
      />
      <InputCpf
        value={cpf}
        onChange={(e) => setCpf(e.target.value)}
      />
      <InputPisNis
        value={pisNis}
        onChange={(e) => setPisNis(e.target.value)}
      />
      <button onClick={() => onPesquisar?.()} className="button-secondary">Pesquisar</button>
    </form>
  );
}
