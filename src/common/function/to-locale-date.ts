export const toLocalDate = (data?: Date) => {
  if (data === undefined || Number.isNaN(data.getTime())) {
    return undefined;
  }
  return data?.toISOString()?.split("T")?.[0]?.split("-")?.reverse()?.join("-");
};