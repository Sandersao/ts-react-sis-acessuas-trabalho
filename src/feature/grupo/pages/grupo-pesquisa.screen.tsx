import { useState } from "react";
import type {
  GrupoListarRequest,
  GrupoResponse,
} from "@src/common/interface/grupo";
import GrupoPesquisa from "@src/feature/grupo/components/grupo-pesquisa";
import GrupoLista from "@src/feature/grupo/components/grupo-lista";
import BtnGoToGrupoCriar from "@src/shared/components/navegacao/btn-go-to-grupo-criar";
import { makeGrupoService } from "@src/service/grupo.service";

const grupoService = makeGrupoService()

function GrupoPesquisaScreen() {
  const [pesquisaRequest, setPesquisaRequest] = useState<GrupoListarRequest>(
    {}
  );
  const [grupoList, setGrupoList] = useState<GrupoResponse[]>([]);

  return (
    <>
      <GrupoPesquisa
        request={pesquisaRequest}
        setRequest={setPesquisaRequest}
        onSubmit={() => {
          grupoService.listar().then((grupoList) => setGrupoList(grupoList))
        }}
      />
      <BtnGoToGrupoCriar />
      <GrupoLista grupoList={grupoList} emptyLabel="Pesquise para listar os grupos" />
    </>
  );
}

export default GrupoPesquisaScreen;
