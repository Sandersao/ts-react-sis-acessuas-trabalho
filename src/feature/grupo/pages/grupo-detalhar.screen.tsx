import type { GrupoDetalharRequest } from "@src/feature/grupo/dto/grupo-detalhar.dto";
import type { OficinaResponse } from "@src/feature/oficina/dto/oficina";
import GrupoDetalhar from "@src/feature/grupo/components/grupo-detalhar";
import { OficinaLista } from "@src/feature/oficina/components/oficina-lista";
import OrgaoDetalhar from "@src/feature/orgao/components/orgao-detalhar";
import ParticipanteLista from "@src/feature/participante/components/participante-lista";
import type { ParticipanteResponse } from "@src/feature/participante/dto/participante.listar.dto";
import { participanteListar } from "@src/feature/participante/services/participante.service";
import ProfissionalLista from "@src/feature/profissional/components/profissional-lista";
import { makeOficinaService } from "@src/feature/oficina/service/oficina.service";
import { BtnGoToGrupoEditar } from "@src/shared/components/navegacao/btn-go-to-grupo-editar";
import { BtnGoToGrupoInativar } from "@src/shared/components/navegacao/btn-go-to-grupo-inativar";
import BtnGoToGrupoListar from "@src/shared/components/navegacao/btn-go-to-grupo-listar";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { grupoListar } from "@src/feature/grupo/service/grupo.service";
import { useParamsParaGrupoDetalharRequestMapper } from "../service/grupo.mapper";
import type { GrupoResponse } from "../dto/grupo-listar.dto";

const oficinaService = makeOficinaService();

function GrupoDetalharScreen() {
  const request: GrupoDetalharRequest =
    useParamsParaGrupoDetalharRequestMapper(useParams());
  const [grupo, setGrupo] = useState<GrupoResponse>();
  const [oficinaList, setOficinaList] = useState<OficinaResponse[]>([]);
  const [participanteList, setParticipanteList] = useState<
    ParticipanteResponse[]
  >([]);

  useEffect(() => {
    grupoListar({ id: request.id }).then((gl) => setGrupo(gl?.[0]));
    oficinaService
      .listar({ grupoId: request.id })
      .then((fetchedOficinaList) => setOficinaList(fetchedOficinaList));
    participanteListar({ grupoId: request.id }).then((pl) => {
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
