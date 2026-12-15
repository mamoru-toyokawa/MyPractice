import { Item } from "../../../shared/tssrc/types";

export function findItem(
    items: Item[],
    targetId: string
): Item | undefined {
    return items.find(item => item.id === targetId);
}