import { functor } from "./functor";
import { identity } from "./identity";

interface MappedSlidingWindow {
    (data: any[]): any;
    accumulator(): any;
    accumulator(x: any): MappedSlidingWindow;
    skipInitial(): number;
    skipInitial(x: number): MappedSlidingWindow;
    source(): any;
    source(x: any): MappedSlidingWindow;
    undefinedValue(): any;
    undefinedValue(x: any): MappedSlidingWindow;
    windowSize(): number;
    windowSize(x: number): MappedSlidingWindow;
}

export default function () {
    let undefinedValue: any;
    let windowSize = 10;
    let accumulator = () => {
        /** Do Nothing */
    };
    let source = identity;
    let skipInitial = 0;

    const mappedSlidingWindow = function (data: any[]) {
        // @ts-ignore
        const size = functor(windowSize).apply(this, arguments);
        const windowData: any[] = [];
        let accumulatorIdx = 0;
    