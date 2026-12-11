// This was created on 12/10/2026 //

type Item = {
    id: string;
    name: string;
    quantity: number;
};

// An example data satisfying the type //
const item: Item = {
    id: "item-1",
    name: "Chicken",
    quantity: 290,
};

type SuccessResult = {
    success: true;
    data: Item;
}

type FailureResult = {
    success: false;
    error: string;
};

type OperationResult = SuccessResult | FailureResult;

function getItem(): OperationResult {
    return {
        success: false,
        error: "This is for the error case"
    };
};

function isValidItem(value: unknown): value is Item {
    if(
        typeof value !== "object" || 
        value === null ||
        Array.isArray(value)
    ) {
        return false;
    }

    if(!("id" in value)){
        return false;
    }

    if(typeof value.id !== "string"){
        return false;
    }

    if(!("name" in value)){
        return false;
    }

    if(typeof value.name !== "string"){
        return false;
    }

    if(!("quantity" in value)){
        return false;
    }

    if(typeof value.quantity !== "number"){
        return false;
    }

    if(!Number.isInteger(value.quantity)){
        return false;
    }

    if(value.quantity < 0 || value.quantity > 10000){
        return false;
    }

    return true;
}


const testCases: unknown[] = [
  {
    id: "item-1",
    name: "Chicken",
    quantity: 250
  },
  {
    id: "item-2",
    name: "Beef",
    quantity: "250"
  },
  {
    id: "item-3",
    quantity: 100
  },
  {
    id: "item-4",
    name: "Pork",
    quantity: 10001
  },
  null,
  []
];

testCases.forEach((item, index) => {
  console.log(
    `Test ${index + 1}:`,
    isValidItem(item)
  );
});


// This function checks whether the returned value satisfies the type defined in OperationResult(either SuccessResult or FailureResult) //
function parseItem(rawJson: string): OperationResult {
    let parsedData: unknown;

    try{
        parsedData = JSON.parse(rawJson);
    }
    catch {
        return {
            success: false,
            error: "Malformed JSON"
        };
    }

    if(!isValidItem(parsedData)){
        return {
            success: false,
            error: "Invalid Item"
        };
    }

    return {
        success: true,
        data: parsedData
    };
}