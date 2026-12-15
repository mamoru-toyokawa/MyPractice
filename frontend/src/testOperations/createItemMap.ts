import { Item } from "../../../shared/tssrc/types";

export function createItemMap(
    items: Item[]
): Map<string, Item> {
    const itemMap = new Map<string, Item>();

    items.forEach(item => {
        itemMap.set(item.id, item);
    });

    return itemMap;
}