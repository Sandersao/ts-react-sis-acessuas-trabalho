import { useEffect, useState } from "react";
import type {
  GrupoListarRequest,
  GrupoResponse,
} from "../../common/interface/grupo";
import GrupoPesquisa from "../../component/grupo/grupo-pesquisa";
import GrupoLista from "../../component/grupo/grupo-lista";
import { grupoListMock } from "../../volatile/mock/grupo";
import BtnGoToGrupoCriar from "../../component/common/navegacao/btn-go-to-grupo-criar";

function GrupoPesquisaScreen() {
  const [pesquisaRequest, setPesquisaRequest] = useState<GrupoListarRequest>(
    {}
  );
  const [grupoList, setGrupoList] = useState<GrupoResponse[]>([]);

  useEffect(() => setGrupoList(grupoListMock), []);
  useEffect(() => setGrupoList(grupoListMock), [pesquisaRequest]);

  return (
    <>
      <GrupoPesquisa
        request={pesquisaRequest}
        setRequest={setPesquisaRequest}
      />
      <BtnGoToGrupoCriar />
      <GrupoLista grupoList={grupoList} />
    </>
  );
}

export default GrupoPesquisaScreen;
