import { useEffect, useMemo, useState } from "react";
import { makeEnderecoService } from "../service/endereco.service";
import type { Cidade } from "../common/interface/grupo";
import { Cache } from "../common/util/cache";

const cache = new Cache<Cidade[]>()

type useCidadeProps = { estadoIbgeId?: string };

export function useCidadeList({ estadoIbgeId }: useCidadeProps) {
  const service = useMemo(() => makeEnderecoService(), []);
  const [list, setList] = useState<Cidade[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>();

  useEffect(() => {

    if (cache.isValid(estadoIbgeId)) {
      setList(cache.getData(estadoIbgeId));
      setLoading(false);
      return;
    }

    service
      .listarCidade({ ibge: estadoIbgeId })
      .then((response) => {
        console.log(response);
        
        cache.setData(response, estadoIbgeId)
        setList(response)
      })
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [estadoIbgeId]);

  return { list: list, loading: loading, error: error };
}
