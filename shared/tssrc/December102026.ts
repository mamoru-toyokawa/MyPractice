export type Ary = {
    id: string;
    content: number;
};

type SuccessInput = {
    success: true;
    input: number;
}

type FailuerInput = {
    success: false;
    error: string
};

type ValidationResult = SuccessInput | FailuerInput;

export function isValidInput(input: unknown): ValidationResult{
    if(typeof input !== "string"){
        return {
            success: false,
            error: "INVALID_INPUT"
        };
    }

    if(!Number.isInteger(Number(input))) {
        return {
            success: false,
            error: "NOT_NUMBER"
        };
    }

    if(Number(input) < 0 || Number(input) > 10000) {
        return {
            success: false,
            error: "OUT_OF_RANGE"
        };
    }

    return {
        success: true,
        input: Number(input)
    };
};