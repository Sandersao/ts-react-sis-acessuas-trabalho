import { useEffect, useState } from "react";
import type { OrgaoResponse } from "@src/feature/orgao/dto/orgao";
import { makeOrgaoService } from "@src/feature/orgao/service/orgao.service";
import { makeEnderecoService } from "@src/feature/endereco/service/endereco.service";
import type { UUID } from "@src/shared/type/uuid";
import type { Cidade, Estado } from "@src/feature/endereco/dto/endereco-listar.dto";

type OrgaoDetalharParams = { orgaoId?: UUID };

const orgaoService = makeOrgaoService();
const enderecoService = makeEnderecoService();

export default function OrgaoDetalhar({
  orgaoId,
}: Readonly<OrgaoDetalharParams>) {
  const [orgao, setOrgao] = useState<OrgaoResponse>();
  const [estado, setEstado] = useState<Estado>();
  const [cidade, setCidade] = useState<Cidade>();

  useEffect(() => {
    orgaoService.listar({ orgaoId: orgaoId }).then((ol) => setOrgao(ol?.[0]));
  }, [orgaoId]);

  useEffect(() => {
    enderecoService
      .listarCidade({ estadoIbge: orgao?.cidadeIbge })
      .then((cl) => setCidade(cl?.[0]));
  }, [orgao]);
  useEffect(() => {
    enderecoService
      .listarEstado({ estadoIbge: cidade?.ufIbge })
      .then((el) => setEstado(el?.[0]));
  }, [cidade]);

  if(orgaoId){
    return <span>Não foi possível encontrar o órgão</span>
  }

  if (orgao === undefined) {
    return <span>Orgão não encontrado</span>;
  }

  if (cidade === undefined) {
    return <></>;
  }

  if (estado === undefined) {
    return <></>;
  }

  return (
    <table>
      <tbody>
        <tr>
          <th>Código do cras</th>
          <td>{orgao.id}</td>
        </tr>
        <tr>
          <th>Nome do cras</th>
          <td>{orgao.nome}</td>
        </tr>
        <tr>
          <th>Cidade</th>
          <td>{cidade.nome}</td>
        </tr>
        <tr>
          <th>Estado</th>
          <td>{estado.nome}</td>
        </tr>
      </tbody>
    </table>
  );
}
