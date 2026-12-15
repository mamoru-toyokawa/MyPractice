import { benchmark } from "../testOperations/benchmark";
import { useState } from "react";
import { findItem } from "../testOperations/findItem";
import { createItemMap } from "../testOperations/createItemMap";
import { Item } from "../../../shared/tssrc/types";

export function BenchMark({ items }: { items: Item[]}) {
    type BenchmarkResult = {
        ary: number | null;
        map: number | null;
    }

    const [result, setResult] = useState<BenchmarkResult>({
        ary: null,
        map: null
    });

    function handleClick(){
        if(items.length === 0){
            console.log("No items available");
            return;
        }

        const targetedItemId: string = items[items.length - 1].id;

        const arrayResult: number = benchmark(() => findItem(items, targetedItemId), 1000);

        const itemMap = createItemMap(items);
        const mapResult: number = benchmark(() => itemMap.get(targetedItemId), 1000);

        setResult(prev => ({
            ...prev,
            ary: arrayResult,
            map: mapResult
        }));

        return;
    }


    return (
        <div>
            <button
                type="button"
                onClick={handleClick}
            >Start lookingup</button>

            <p>Result of find: {result.ary}</p>
            <p>Result of map: {result.map}</p>
        </div>
    )
}