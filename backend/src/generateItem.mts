import type { Item } from "../../shared/tssrc/types.ts"
import { isValidCount } from "../../shared/tssrc/isValidCount.ts"
import { randomUUID } from "node:crypto";

export function generateItems(count: number): Item[] {

    // Runtime validation //
    if(!isValidCount(count)){
        throw new RangeError("Invalid item count");
    }

    const ary: Item[] = [];

    for(let i = 0; i < count; i++){
        const result: Item = {
            id: randomUUID(),
            name: `item-${i}`,
            quantity: i
        };
        ary.push(result);
    }

    return ary;
}