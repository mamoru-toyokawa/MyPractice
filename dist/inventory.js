"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// An example data satisfying the type //
const item = {
    id: "item-1",
    name: "Chicken",
    quantity: 290,
};
function getItem() {
    return {
        success: false,
        error: "This is for the error case"
    };
}
;
function isValidItem(value) {
    if (typeof value !== "object" ||
        value === null ||
        Array.isArray(value)) {
        return false;
    }
    if (!("id" in value)) {
        return false;
    }
    if (typeof value.id !== "string") {
        return false;
    }
    if (!("name" in value)) {
        return false;
    }
    if (typeof value.name !== "string") {
        return false;
    }
    if (!("quantity" in value)) {
        return false;
    }
    if (typeof value.quantity !== "number") {
        return false;
    }
    if (!Number.isInteger(value.quantity)) {
        return false;
    }
    if (value.quantity < 0 || value.quantity > 10000) {
        return false;
    }
    return true;
}
const testCases = [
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
    console.log(`Test ${index + 1}:`, isValidItem(item));
});
const malformedData = JSON.parse('{"id": "item-1",');
console.log(isValidItem(malformedData));
