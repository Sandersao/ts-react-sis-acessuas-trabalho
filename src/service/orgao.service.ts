import type { UUID } from "@src/common/function/make-uuid";
import { orgaoListMock } from "@src/volatile/mock/orgao";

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
