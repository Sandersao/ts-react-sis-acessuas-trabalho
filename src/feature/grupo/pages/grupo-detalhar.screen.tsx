import { useParams } from "react-router-dom";
import { grupoConverter } from "@src/common/converter/grupo-converter";
import GrupoDetalhar from "@src/feature/grupo/components/grupo-detalhar";
import BtnGoToGrupoListar from "@src/shared/components/navegacao/btn-go-to-grupo-listar";
import type {
  GrupoDetalharRequest,
  GrupoResponse,
} from "@src/common/interface/grupo";
import {OficinaLista} from "@src/feature/oficina/components/oficina-lista";
import { useEffect, useState } from "react";
import ParticipanteLista from "@src/feature/participante/components/participante-lista";
import OrgaoDetalhar from "@src/feature/orgao/components/orgao-detalhar";
import ProfissionalLista from "@src/feature/profissional/components/profissional-lista";
import { BtnGoToGrupoEditar } from "@src/shared/components/navegacao/btn-go-to-grupo-editar";
import { BtnGoToGrupoInativar } from "@src/shared/components/navegacao/btn-go-to-grupo-inativar";
import { makeGrupoService } from "@src/service/grupo.service";
import { makeOficinaService } from "@src/service/oficina.service";
import type { OficinaResponse } from "@src/common/interface/oficina";
import { makeParticipanteService } from "@src/service/participante/participante.service";
import type { ParticipanteResponse } from "@src/service/participante/participante.response";

const grupoService = makeGrupoService();
const oficinaService = makeOficinaService();
const participanteService = makeParticipanteService();

function GrupoDetalharScreen() {
  const request: GrupoDetalharRequest =
    grupoConverter.useParamsParaGrupoDetalharRequest(useParams());
  const [grupo, setGrupo] = useState<GrupoResponse>();
  const [oficinaList, setOficinaList] = useState<OficinaResponse[]>([]);
  const [participanteList, setParticipanteList] = useState<
    ParticipanteResponse[]
  >([]);

  useEffect(() => {
    grupoService.listar({ id: request.id }).then((gl) => setGrupo(gl?.[0]));
    oficinaService
      .listar({ grupoId: request.id })
      .then((fetchedOficinaList) => setOficinaList(fetchedOficinaList));
    participanteService.listar({ grupoId: request.id }).then((pl) => {
      setParticipanteList(pl);
    });
  }, [request.id]);

  return (
    <>
      <BtnGoToGrupoListar label="Voltar" />
      <h1 className="titulo">Detalhe do grupo: {grupo?.nome}</h1>
      {grupo !== undefined && (
        <>
          <GrupoDetalhar grupo={grupo} />
          <BtnGoToGrupoEditar grupo={grupo} />
          <BtnGoToGrupoInativar grupo={grupo} />
        </>
      )}

      <h1 className="titulo">Participantes</h1>
      <ParticipanteLista participanteList={participanteList} />

      <h1 className="titulo">Oficinas</h1>
      <OficinaLista oficinaList={oficinaList} />

      <h1 className="titulo">Corpo técnico</h1>
      <ProfissionalLista grupo={grupo} />

      <h1 className="titulo">CRAS</h1>
      <OrgaoDetalhar orgaoId={grupo?.crasId} />

      {grupo?.orgaoExeucaoId && (
        <>
          <h1 className="titulo">Local de execução indireta</h1>
          <OrgaoDetalhar orgaoId={grupo?.orgaoExeucaoId} />
        </>
      )}
    </>
  );
}

export default GrupoDetalharScreen;
