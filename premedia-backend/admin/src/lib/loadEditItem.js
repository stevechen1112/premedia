/**
 * Load a single admin edit record with list-endpoint fallback.
 */
export async function loadEditItem({ fetchOne, fetchList, id, mapItem }) {
  try {
    const res = await fetchOne(id);
    return mapItem(res.data);
  } catch {
    const res = await fetchList();
    const item = res.data.find((row) => row.id === id);
    if (!item) throw new Error('找不到資料');
    return mapItem(item);
  }
}
