import { useLocation } from "react-router-dom";
import BtnGoToDashboard from "@src/shared/components/navegacao/btn-go-to-dashboard";
import BtnGoToGrupoListar from "@src/shared/components/navegacao/btn-go-to-grupo-listar";
import BtnGoToParticipanteListar from "@src/shared/components/navegacao/btn-go-to-participante-listar";
import { BtnGoToPrincipal } from "@src/shared/components/navegacao/btn-go-to-principal";
import { BtnGoToSair } from "@src/shared/components/navegacao/btn-go-to-sair";
import { useState } from "react";
import { BtnLogo } from "@src/shared/components/navegacao/btn-logo";

const rotasSemMenu = new Set()
rotasSemMenu.add('/sair')

function Menu() {
    const [menuUsuarioAtivo, setMenuUsuarioAtivo]= useState<boolean>(false)

    const location = useLocation()
    if(rotasSemMenu.has(location.pathname)){
        return <></>
    }

    return <div className="menu">
        <ul>
            <li><BtnLogo/></li>
        </ul>
        <ul className="container">
            <li><BtnGoToPrincipal/></li>
            <li><BtnGoToGrupoListar /></li>
            <li><BtnGoToParticipanteListar /></li>
            <li><BtnGoToDashboard /></li>
        </ul>
        <ul>
            <li className="dropdown">
                <button onClick={() => setMenuUsuarioAtivo(ua => !ua)}>Imagem usuario</button>
                <ul className={['dropdown-menu', (menuUsuarioAtivo ? 'active' : undefined)].join(' ')}>
                    <li>Nome usuário</li>
                    <li>Cargo usuário</li>
                    <li><BtnGoToSair/></li>
                </ul>
            </li>
        </ul>
    </div>
}

export default Menu