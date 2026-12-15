export type Item =  {
    id: string;
    name: string;
    quantity: number;
}

export function isValidItem(item: unknown): item is Item {
    if(typeof item !== "object"){
        return false;
    }

    if(item === null){
        return false;
    }

    if(Array.isArray(item)){
        return false;
    }

    if(!("id" in item)){
        return false;
    };

    if(typeof item.id !== "string"){
        return false;
    };

    if(!("name" in item)) {
        return false;
    };

    if(typeof item.name !== "string"){
        return false;
    };

    if(!("quantity" in item)){
        return false;
    };

    if(typeof item.quantity !== "number"){
        return false;
    };

    return true;
}