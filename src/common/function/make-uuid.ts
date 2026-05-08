import type { UUID } from "@src/shared/type/uuid";

export function makeUuid(): UUID{
    return crypto.randomUUID();
}