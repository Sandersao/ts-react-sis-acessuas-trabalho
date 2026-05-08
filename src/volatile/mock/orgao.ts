import { makeUuid } from "@src/common/function/make-uuid"
import type { OrgaoResponse } from "@src/feature/orgao/dto/orgao"

const orgaoListMock: OrgaoResponse[] = [
    {id: makeUuid(), nome: 'Órgão de testes 1', cidadeIbge: 1200013, categoria: "cras"},
    {id: makeUuid(), nome: 'Órgão de testes 2', cidadeIbge: 1200013, categoria: "cras"},
    {id: makeUuid(), nome: 'Órgão de testes 3', cidadeIbge: 1200401, categoria: "ong"},
    {id: makeUuid(), nome: 'Órgão de testes 4', cidadeIbge: 5300108, categoria: "cras"},
    {id: makeUuid(), nome: 'Órgão de testes 5', cidadeIbge: 5300108, categoria: "ong"},
    {id: makeUuid(), nome: 'Órgão de testes 6', cidadeIbge: 5300108, categoria: "ong"}
]

export {orgaoListMock}