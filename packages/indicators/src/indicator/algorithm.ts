import { identity, merge, slidingWindow } from "../utils";

export interface Algorithm {
    (data: any[]): any;
    accumulator(): any;
    accumulator(newAccumulator: any): Algorithm;
    windowSize(): number;
    windowSize(windowSize: number): Algorithm;
    merge(): any;
    merge(newMerge: any): Algorithm;
}

export default function () {
    let windowSize = 1;
    let accumulator = identity;
    let mergeAs = identity;

    function algorithm(data: any[]) {
        const defaultAlgorithm = slidingWindow().windowSize(windowSize).accumulator(accumulator);

        const calculator = merge().algorithm(defaultAlgorithm).merge(mergeAs);

        const newData = calculator(