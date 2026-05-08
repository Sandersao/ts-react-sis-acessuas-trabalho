import { type UUID } from "@src/shared/type/uuid";
import { makeRange } from "@src/common/function/make-range";
import type {
  ProfissionalResponse,
  ProfissionalResponseFromacao,
  ProfissionalResponseVinculoTipo,
} from "@src/feature/profissional/dto/profissional";
import { makeUuid } from "@src/common/function/make-uuid";

type generateProfissionalProps = {
  id: UUID;
  nome: string;
  formacao: ProfissionalResponseFromacao;
  index: number
};

function generateProfissional({
  id,
  nome,
  formacao,
  index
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
      orgaoId: Number.parseInt((index/5).toFixed(0)),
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
        id: makeUuid(),
        nome: `Pessoa ${i}`,
        formacao: formacao,
        index: index
      })
    );
  }
}

export { profissionalListMock };
