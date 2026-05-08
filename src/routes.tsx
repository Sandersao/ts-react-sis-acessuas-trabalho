import { Routes, Route } from "react-router-dom"
import NotFound from "@src/component/common/not-found"
import GrupoPesquisaScreen from "@src/application/grupo/grupo-pesquisa.screen"
import GrupoDetalharScreen from "@src/application/grupo/grupo-detalhar.screen"
// import OficinaListarScreen from "@src/application/oficina/oficina-listar.screen"
import ParticipanteListarScreen from "@src/application/participante/participante-listar.screen"
import GrupoCriarScreen from "@src/application/grupo/grupo-criar.screen"

export default function AppRouting() {
    return (
    <Routes>
        <Route path="/grupo/listar" element={<GrupoPesquisaScreen />} />
        <Route path="/grupo/criar" element={<GrupoCriarScreen />} />
        <Route path="/grupo/detalhar/:id" element={<GrupoDetalharScreen/>}/>
        <Route path="/participante/listar" element={<ParticipanteListarScreen/>}/>
        <Route path="/participante/listar/:grupoId" element={<ParticipanteListarScreen/>}/>
        <Route path="*" element={<NotFound />} />
    </Routes>
    )
}