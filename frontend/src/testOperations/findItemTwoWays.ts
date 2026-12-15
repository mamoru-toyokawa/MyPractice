import { findItem } from "./findItem";
import { createItemMap } from "./createItemMap";
import { Item } from "../../../shared/tssrc/types";

export function findItemTwoWays(items: Item[]){
    const targetedItem: Item = items[items.length - 1];

    if(targetedItem === undefined){
        console.log("No items avaliable");
        return;
    }

    const targetId: string = targetedItem.id;

    const itemMap = createItemMap(items);

    const arrayResult = findItem(items, targetId);
    const mapResult = itemMap.get(targetId);

    console.log("Array result: ", arrayResult);
    console.log("Map result: ", mapResult);

    console.log("Same object: ", arrayResult === mapResult);
}
