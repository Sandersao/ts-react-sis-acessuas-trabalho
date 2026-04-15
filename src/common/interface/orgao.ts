export interface OrgaoResponse {
    id: string
    nome: string
    cidadeIbge?: string
    categoria?: 'cras' | 'ong'
}