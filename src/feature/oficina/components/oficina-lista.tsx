import type { ReactNode } from "react";
import type { OficinaResponse } from "@src/common/interface/oficina";
import { dateToBrDate } from "@src/common/pipes/datePipes";
import { limitarTexto } from "@src/component/common/styles";

type OficinaListaProps = {
  oficinaList: OficinaResponse[];
  acaoList?: (o: OficinaResponse) => ReactNode;
};

export function OficinaLista({
  oficinaList,
  acaoList,
}: Readonly<OficinaListaProps>) {
  return (
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Nome</th>
          <th>Data</th>
          <th title="Carga horária">Horas</th>
          {acaoList && <th className="actions"></th>}
        </tr>
      </thead>
      <tbody>
        {oficinaList.length === 0 && (
          <tr>
            <td colSpan={4}>Nenhuma oficina encontrada</td>
          </tr>
        )}
        {oficinaList.length > 0 &&
          oficinaList.map((oficina) => (
            <tr key={oficina.id}>
              <td title={oficina.id} style={limitarTexto()}>
                {oficina.id}
              </td>
              <td>{oficina.nome}</td>
              <td>{dateToBrDate(oficina.realizacaoData) ?? "--"}</td>
              <td>{oficina.cargaHoraria ?? "--"}</td>
              {acaoList && <td>{acaoList(oficina)}</td>}
            </tr>
          ))}
      </tbody>
    </table>
  );
}
