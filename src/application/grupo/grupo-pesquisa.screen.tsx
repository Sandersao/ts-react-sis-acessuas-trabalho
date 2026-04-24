import { useState } from "react";
import type {
  GrupoListarRequest,
  GrupoResponse,
} from "../../common/interface/grupo";
import GrupoPesquisa from "../../component/grupo/grupo-pesquisa";
import GrupoLista from "../../component/grupo/grupo-lista";
import BtnGoToGrupoCriar from "../../component/common/navegacao/btn-go-to-grupo-criar";
import { makeGrupoService } from "../../service/grupo.service";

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
