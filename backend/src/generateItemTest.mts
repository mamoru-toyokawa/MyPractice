import { generateItems } from "./generateItem.mts";
import { isValidItem } from "../../shared/tssrc/types.ts";

const items = generateItems(1000);

const uniqueIds = new Set(items.map(item => item.id)); // This holds an array of all the items' ids //

console.log(items.length === 1000);
console.log(uniqueIds.size === 1000);
console.log(items.every(isValidItem));