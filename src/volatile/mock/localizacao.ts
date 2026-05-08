import type { Cidade, Estado } from "@src/feature/endereco/dto/endereco-listar.dto"

const cidadeListMock: Cidade[] = [
    { ibge: 1200013, nome: 'Acrelândia', ufIbge: 12 },
    { ibge: 1200401, nome: 'Rio Branco', ufIbge: 12 },
    { ibge: 5300108, nome: 'Brasília', ufIbge: 53 }
]

const estadoListMock: Estado[] = [
    { ibge: 12, nome: 'Acre' },
    { ibge: 53, nome: 'Distrito federal' }
]

export {estadoListMock, cidadeListMock}