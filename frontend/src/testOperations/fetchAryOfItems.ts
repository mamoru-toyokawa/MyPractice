import { Item, isValidItem } from "../../../shared/tssrc/types";

type FetchItemResult = 
    | {
        status: "success";
        items: Item[];
        error: null;
    }
    | {
        status: "error";
        items: [];
        error: string;
    };

export async function fetchAryOfItems(
    count: number
): Promise<FetchItemResult> {
    try{
        const response = await fetch(
            `/api/items?count=${count}`
        );

        if(!response.ok){
            return {
                status: "error",
                items: [],
                error: `HTTP error: ${response.status}`
            };
        }

        const data: unknown = await response.json();

        // Validation for the data returned from json //
        if(
            typeof data !== "object" ||
            data === null || 
            !("items" in data) ||
            !Array.isArray(data.items)
        ) {
            return {
                status: "error",
                items: [],
                error: "Invalid response structure"
            };
        }

        const items: unknown[] = data.items;

        if(!items.every(isValidItem)){
            return {
                status: "error",
                items: [],
                error: "Invalid item data"
            }
        };

        return {
            status: "success",
            items,
            error: null
        };
    } catch (error) {
        return {
            status: "error",
            items: [],
            error: error instanceof Error
                ? error.message
                : "Unknown error"
        }
    }

}