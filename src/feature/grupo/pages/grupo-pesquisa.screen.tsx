import { useState } from "react";
import GrupoPesquisa from "@src/feature/grupo/components/grupo-pesquisa";
import GrupoLista from "@src/feature/grupo/components/grupo-lista";
import BtnGoToGrupoCriar from "@src/shared/components/navegacao/btn-go-to-grupo-criar";
import { grupoListar } from "@src/feature/grupo/service/grupo.service";
import type { GrupoListarRequest, GrupoResponse } from "../dto/grupo-listar.dto";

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
          grupoListar().then((grupoList) => setGrupoList(grupoList))
        }}
      />
      <BtnGoToGrupoCriar />
      <GrupoLista grupoList={grupoList} emptyLabel="Pesquise para listar os grupos" />
    </>
  );
}

export default GrupoPesquisaScreen;
