import { makeRange } from "../../common/function/make-range";
import type {
  ProfissionalResponse,
  ProfissionalResponseFromacao,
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
  return {
    id: id,
    nome: nome,
    formacao: formacao,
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
