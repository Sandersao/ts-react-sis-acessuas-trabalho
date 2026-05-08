import { Routes, Route } from "react-router-dom"
import NotFound from "@src/component/common/not-found"
import GrupoPesquisaScreen from "@src/feature/grupo/pages/grupo-pesquisa.screen"
import GrupoDetalharScreen from "@src/feature/grupo/pages/grupo-detalhar.screen"
import ParticipanteListarScreen from "@src/feature/participante/pages/participante-listar.screen"
import GrupoCriarScreen from "@src/feature/grupo/pages/grupo-criar.screen"
import { ROUTES } from "@src/app/routes/route-paths"

export function AppRouting() {
    return (
    <Routes>
        <Route path={ROUTES.GRUPO_LISTAR} element={<GrupoPesquisaScreen />} />
        <Route path={ROUTES.GRUPO_CRIAR} element={<GrupoCriarScreen />} />
        <Route path={ROUTES.GRUPO_DETALHAR} element={<GrupoDetalharScreen/>}/>
        <Route path={ROUTES.PARTICIPANTE_LISTAR} element={<ParticipanteListarScreen/>}/>
        <Route path="*" element={<NotFound />} />
    </Routes>
    )
}