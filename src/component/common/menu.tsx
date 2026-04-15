import { useLocation } from "react-router-dom";
import BtnGoToDashboard from "./navegacao/btn-go-to-dashboard";
import BtnGoToGrupoListar from "./navegacao/btn-go-to-grupo-listar";
import BtnGoToParticipanteListar from "./navegacao/btn-go-to-participante-listar";
import { BtnGoToPrincipal } from "./navegacao/btn-go-to-principal";
import { BtnGoToSair } from "./navegacao/btn-go-to-sair";

const rotasSemMenu = new Set()
rotasSemMenu.add('/sair')

function Menu() {
    const location = useLocation()
    if(rotasSemMenu.has(location.pathname)){
        return <></>
    }

    return <>
        <ul>
            <li><BtnGoToPrincipal/></li>
        </ul>
        <ul>
            <li><BtnGoToGrupoListar /></li>
            <li><BtnGoToParticipanteListar /></li>
            <li><BtnGoToDashboard /></li>
        </ul>
        <ul>
            <li>
                <span className="img-usuario">Imagem usuario</span>
                <ul>
                    <li>Nome usuário</li>
                    <li>Cargo usuário</li>
                    <li><BtnGoToSair/></li>
                </ul>
            </li>
        </ul>
    </>
}

export default Menu