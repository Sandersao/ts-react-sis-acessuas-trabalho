import type { GrupoListarRequest } from "../../common/interface/grupo"
import InputEstado from "../common/inputs/input-estado"
import InputCidade from "../common/inputs/input-cidade"
import InputOrgao from "../common/inputs/input-orgao"
import InputEstagio from "../common/inputs/input-estagio"

type GrupoPesquisaParams = { request: GrupoListarRequest, setRequest: (request: GrupoListarRequest) => void }
function GrupoPesquisa({ request, setRequest }: Readonly<GrupoPesquisaParams>) {
    return <>
        <h3>Pesquisa de grupos</h3>
        <form onSubmit={(e) => {
            e.preventDefault();
        }}>
            <InputEstado onChange={(estadoIbge) => setRequest({ ...request, estadoIdIbge: estadoIbge })} />
            <InputCidade onChange={(cidadeIdIbge) => setRequest({ ...request, cidadeIdIbge: cidadeIdIbge })} estadoIbgeId={request.estadoIdIbge} />
            <InputOrgao onChange={(orgaoId) => setRequest({ ...request, orgaoId: orgaoId })} cidadeIbgeId={request.cidadeIdIbge} />
            <InputEstagio onChange={(estagioId) => setRequest({ ...request, estagioId: estagioId})}/>
            <button type="submit"> Pequisar</button>
        </form>
    </>
}

export default GrupoPesquisa