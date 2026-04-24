import { makeRange } from "../../common/function/make-range";
import type {
  ProfissionalResponse,
  ProfissionalResponseFromacao,
  ProfissionalResponseVinculoTipo,
} from "../../common/interface/profissional";

type generateProfissionalProps = {
  id: number;
  nome: string;
  formacao: ProfissionalResponseFromacao;
};

function generateProfissional({
  id,
  nome,
  formacao,
}: generateProfissionalProps): ProfissionalResponse {
  const vinculoTipo = ((): ProfissionalResponseVinculoTipo =>{
    const random = Math.random() * 3;
    if(random <= 1){
      return 'medio';
    }

    if(random <= 2){
      return 'superior';
    }

    return 'coordenador';
  })()
  return {
    id: id,
    nome: nome,
    formacao: formacao,
    vinculo: {
      orgaoId: Number.parseInt((id/5).toFixed(0)),
      profissionalId: id,
      vinculoTipo: vinculoTipo
    }
  };
}

const profissionalListMock: ProfissionalResponse[] = [];

if (profissionalListMock.length === 0) {
  const range = makeRange(30);
  for (const i in range) {
    const index = Number.parseInt(i);

    let formacao: ProfissionalResponseFromacao = "medio";

    if (index % 4 === 0) {
      formacao = "doutorado";
    }

    if (index % 3 === 0) {
      formacao = "superior";
    }

    profissionalListMock.push(
      generateProfissional({
        id: index+1,
        nome: `Pessoa ${i}`,
        formacao: formacao,
      })
    );
  }
}

export { profissionalListMock };
