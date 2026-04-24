import type { UUID } from "../common/function/makeUuid";
import { orgaoListMock } from "../volatile/mock/orgao";

class OrgaoService {
  async listar({ orgaoId }: { orgaoId?: UUID } = {}) {
    let orgaoList = [...(orgaoListMock ?? [])];
    if (orgaoId) {
      orgaoList = orgaoList.filter((o) => o.id === orgaoId);
    }
    return orgaoList;
  }
}

let orgaoService: OrgaoService;

export function makeOrgaoService() {
  orgaoService ??= new OrgaoService();
  return orgaoService;
}
