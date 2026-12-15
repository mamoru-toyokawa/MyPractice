export function benchmark(
    operation: () => unknown,
    iterations: number
): number{
    if(
        typeof iterations !== "number" || 
        iterations <= 0
    ){
        return 0;
    }

    const start = performance.now();

    for(let i = 0; i < iterations; i++){
        operation();
    }

    const end = performance.now();

    const totalTime = end - start;
    return totalTime;
}