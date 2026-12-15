import { useState } from "react";
import { fetchAryOfItems } from "../testOperations/fetchAryOfItems";
import { Item } from "../../../shared/tssrc/types";
import { findItemTwoWays } from "../testOperations/findItemTwoWays";
import { BenchMark } from "./BenchMark";

type Status = "idle" | "loading" | "success" | "error";

export function December142026() {

    const [status, setStatus] = useState<Status>("idle");
    const [items, setItems] = useState<Item[]>([]);
    const [error, setError] = useState<string | null>(null);

    const [userInput, setUserInput] = useState("");

    async function handleSubmit(
        e: React.SubmitEvent<HTMLFormElement>
    ){
        e.preventDefault();

        setStatus("loading");
        setError(null);
        
        const result = await fetchAryOfItems(Number(userInput));

        setStatus(result.status);
        setItems(result.items);
        setError(result.error);
    }

    function handleClick(){
        if(items.length === 0){
            console.log("No items available");
            return;
        }

        findItemTwoWays(items);
        return;
    }


    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="userinput">Type in a number</label>
                <input
                    type="number"
                    id="userinput"
                    value={userInput}
                    onChange={(e) => setUserInput(e.currentTarget.value)} 
                ></input>
                <button
                    type="submit"
                >Submit</button>
            </form>       

            <p>Status: {status}</p>
            <p>Items received: {items.length}</p>
            {error && <p role="alert">{error}</p>}     

            <button
                type="button"
                onClick={handleClick}
            >Lookup</button>

            <BenchMark 
                items={items}
            />
        </div>

    )
}