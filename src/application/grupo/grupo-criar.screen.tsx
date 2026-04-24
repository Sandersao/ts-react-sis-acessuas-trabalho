import { useState } from "react";
import BtnGoToGrupoListar from "../../component/common/navegacao/btn-go-to-grupo-listar";
import { OficinaLista } from "../../component/oficina/oficina-lista";
import type { OficinaResponse } from "../../common/interface/oficina";
import { GrupoFormulario } from "../../component/grupo/grupo-formulario";
import { OficinaFormulario } from "../../component/oficina/oficina-formulario";
import type {GrupoCadastrarRequest} from "../../common/interface/grupo";
import { mapperOficinaFormRequestToOficinaResponse } from "../../common/mapper/mapper.oficina-form-request-to-oficina-response";
import ParticipanteLista from "../../component/participante/participante-lista";
import { Modal } from "../../component/common/modal";
import BtnGoToOficinaModalCriacao from "../../component/common/navegacao/btn-go-to-oficina-modal-criacao";
import BtnGoToParticipanteModalVinculo from "../../component/common/navegacao/btn-go-to-participante-modal-vinculo";
import { ParticipantePesquisa } from "../../component/participante/participante-pesquisa";
import BtnParticipanteVincular from "../../component/common/navegacao/btn-participante-vincular";
import type { ParticipanteResponse } from "../../service/participante/participante.response";
import BtnParticipanteDesvincular from "../../component/common/navegacao/btn-participante-desvincular";
import BtnOficinaRemover from "../../component/common/navegacao/btn-oficina-remover";
import { makeUuid } from "../../common/function/makeUuid";
import { makeGrupoService } from "../../service/grupo.service";
import { makeOficinaService } from "../../service/oficina.service";
import { makeParticipanteService } from "../../service/participante/participante.service";
import { useNavigate, type NavigateFunction } from "react-router-dom";
import { mapperParticipanteResponseToParticipanteVinculoRequest } from "../../common/mapper/mapper.participante-response-to-participante-vinculo-request";

type GrupoCriarModal = "oficina-cadastro" | "participante-vinculo";

const grupoService = makeGrupoService();
const oficinaService = makeOficinaService();
const participanteService = makeParticipanteService();

const persistir = async (
  {
    grupo,
    oficinaList,
    participanteList,
  }: {
    grupo: GrupoCadastrarRequest;
    oficinaList: OficinaResponse[];
    participanteList: ParticipanteResponse[];
  },
  button: HTMLButtonElement,
  navigate: NavigateFunction,
  tryCount: number = 0,
  tryMax: number = 3
) => {
  let grupoPersistido;
  while (grupoPersistido === undefined && tryCount < tryMax) {
    grupoPersistido = await grupoService.cadastrar(grupo);
  }
  tryCount = 0;
  if (!grupoPersistido) {
    console.error("Grupo não pôde ser persistido");
    button.disabled = false;
    return;
  }

  let oficinaListInterno;
  while (oficinaListInterno === undefined && tryCount < tryMax) {
    oficinaListInterno = await oficinaService.cadastrar(oficinaList);
  }
  tryCount = 0;
  if (!oficinaListInterno) {
    console.error("Grupo não pôde ser persistido");
    button.disabled = false;
    return;
  }

  let participanteListInterno;
  while (participanteListInterno === undefined && tryCount < tryMax) {
    participanteListInterno = await participanteService.vincular(
      participanteList.map((p) =>
        mapperParticipanteResponseToParticipanteVinculoRequest(grupo.id!, p)
      )
    );
  }
  if (!participanteListInterno) {
    console.error("Grupo não pôde ser persistido");
    button.disabled = false;
    return;
  }

  navigate("/grupo/listar");
};

export default function GrupoCriarScreen() {
  const navigate = useNavigate();
  const [modalAberta, setModalAberta] = useState<GrupoCriarModal>();

  const [grupo, setGrupo] = useState<GrupoCadastrarRequest>({ id: makeUuid(), modoExecucao: {tipo: 'direta'} });
  const [oficinaList, setOficinaList] = useState<OficinaResponse[]>([]);
  const [participanteList, setParticipanteList] = useState<
    ParticipanteResponse[]
  >([]);

  const [participanteVinculoList, setParticipanteVinculoList] = useState<
    ParticipanteResponse[]
  >([]);

  const btnOficinaRemover = (o: OficinaResponse) => (
    <BtnOficinaRemover oficina={o} setOficinaList={setOficinaList} />
  );

  const btnParticipanteVincular = (p: ParticipanteResponse) => (
    <BtnParticipanteVincular
      participante={p}
      setParticipanteList={setParticipanteList}
    />
  );
  const btnParticipanteDesvincular = (p: ParticipanteResponse) => (
    <BtnParticipanteDesvincular
      participante={p}
      setParticipanteList={setParticipanteList}
    />
  );

  return (
    <>
      <BtnGoToGrupoListar label="Voltar" />

      <h1 className="titulo">Grupo</h1>
      <GrupoFormulario setGrupo={setGrupo} grupo={grupo} />

      <h1 className="titulo">Oficina</h1>
      <Modal
        title="Criação de oficina"
        isOpen={modalAberta === "oficina-cadastro"}
        onClose={() => setModalAberta(undefined)}
      >
        <OficinaFormulario
          setOficinaList={setOficinaList}
          grupoId={grupo.id}
          endEvent={() => setModalAberta(undefined)}
        />
      </Modal>
      <BtnGoToOficinaModalCriacao
        onClick={() => setModalAberta("oficina-cadastro")}
      />
      <OficinaLista
        oficinaList={oficinaList.map(mapperOficinaFormRequestToOficinaResponse)}
        acaoList={btnOficinaRemover}
      />

      <h1 className="titulo">Participantes</h1>
      <Modal
        title="Vinculo de participante"
        isOpen={modalAberta === "participante-vinculo"}
        onClose={() => setModalAberta(undefined)}
      >
        <ParticipantePesquisa
          onPesquisar={() => {}}
          setParticipanteList={setParticipanteVinculoList}
        />
        <ParticipanteLista
          participanteList={participanteVinculoList}
          acaoList={btnParticipanteVincular}
        />
      </Modal>
      <BtnGoToParticipanteModalVinculo
        onClick={() => setModalAberta("participante-vinculo")}
      />
      <ParticipanteLista
        participanteList={participanteList}
        acaoList={btnParticipanteDesvincular}
      />

      <button
        onClick={(e) => {
          const button = e.target as HTMLButtonElement;
          button.disabled = true;
          persistir({ grupo, oficinaList, participanteList }, button, navigate);
        }}
        className="button-primary"
      >
        Concluir grupo
      </button>
    </>
  );
}
