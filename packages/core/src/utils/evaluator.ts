import { max, min } from "d3-array";
import { ScaleContinuousNumeric, ScaleTime } from "d3-scale";
import { getClosestItemIndexes, head, isDefined, isNotDefined, last } from "../utils";

function getNewEnd<T, TAccessor extends number | Date>(
    fallbackEnd: { lastItem: T; lastItemX: TAccessor },
    xAccessor: (item: T) => TAccessor,
    initialXScale: ScaleContinuousNumeric<number, number> | ScaleTime<number, number>,
    start: any,
) {
    const { lastItem, lastItemX } = fallbackEnd;

    const lastItemXValue = xAccessor(lastItem);

    const [rangeStart, rangeEnd] = initialXScale.range();

    const newEnd =
        ((rangeEnd - rangeStart) / (lastItemX.valueOf() - rangeStart)) * (lastItemXValue.valueOf() - start.valueOf()) +
        start.valueOf();

    return newEnd;
}

function extentsWrapper<TDomain extends number | Date>(
    useWholeData: boolean,
    clamp:
        | boolean
        | "left"
        | "right"
        | "both"
        | ((domain: [TDomain, TDomain], headTail: [TDomain, TDomain]) => [TDomain, TDomain]),
    pointsPerPxThreshold: number,
    minPointsPerPxThreshold: number,
    flipXScale: boolean,
) {
    function filterData<T>(
        data: T[],
        inputDomain: [TDomain, TDomain],
        xAccessor: (item: T) => TDomain,
        initialXScale: ScaleContinuousNumeric<number, number> | ScaleTime<number, number>,
        { currentPlotData, currentDomain, fallbackStart, fallbackEnd, ignoreThresholds = false }: any = {},
    ) {
        if (useWholeData) {
            return { plotData: data, domain: inputDomain };
        }

        let left: TDomain = head(inputDomain);
        let right: TDomain = last(inputDomain);
        let clampedDomain = inputDomain;

        let filteredData = getFilteredResponse(data, left, right, xAccessor);
        if (filteredData.length === 1 && fallbackStart !== undefined) {
            left = fallbackStart;
            right = getNewEnd(fallbackEnd