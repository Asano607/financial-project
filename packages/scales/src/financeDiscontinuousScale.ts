import { ascending } from "d3-array";
import { scaleLinear, InterpolatorFactory } from "d3-scale";
import { levelDefinition } from "./levels";

const MAX_LEVEL = levelDefinition.length - 1;

export default function financeDiscontinuousScale(index: any[], backingLinearScale = scaleLinear()) {
    if (index === undefined) {
        throw new Error("Use the discontinuousTimeScaleProvider to create financeDiscontinuousScale");
    }

    function scale(newScale: number) {
        return backingLinearScale(newScale);
    }
    scale.invert = (value: number) => {
        const inverted = backingLinearScale.invert(value);
        return Math.round(inverted * 10000) / 10000;
    };
    scale.domain = (newDomain?: number[]) => {
        if (newDomain === undefined) {
            return backingLinearScale.domain();
        }

        backingLinearScale.domain(newDomain);
        return scale;
    };
    scale.range = (range?: number[]) => {
        if (range === undefined) {
            return backingLinearScale.range();
        }

        backingLinearScale.range(range);
        return scale;
    };
    scale.rangeRound = (range: number[]) => {
        return backingLinearScale.rangeRound(range);
    };
    scale.clamp = (clamp?: boolean) => {
        if (clamp === undefined) {
            return backingLinearScale.clamp();
        }

        backingLinearScale.clamp(clamp);
        return scale;
    };
    scale.interpolate = (interpolate?: InterpolatorFactory<number, number>) => {
        if (interpolate === undefined) {
            return backingLinearScale.interpolate();
        }

        backingLinearScale.interpolate(interpolate);
        return scale;
    };
    scale.ticks = (m?: number) => {
        const backingTicks = backingLinearScale.ticks(m);
        const ticksMap = new Map<number, any[]>();

        const [domainStart, domainEnd] = backingLinearScale.domain();

        const dStart = Math.ceil(domainStart);
        const dHead = index[0]?.index;
        const start = Math.max(dStart, dHead) + Math.abs(dHead);
        const end = Math.min(Math.floor(domainEnd), index[index.length - 1]?.index) + Math.abs(dHead);

        const desiredTickCount = Math.ceil(((end - start) / (domainEnd - domainStart)) * backingTicks.length);

        for (let i = MAX_LEVEL; i >= 0; i--) {
            const ticksAtLevel = ticksMap.get(i);
            const temp = ticksAtLevel === undefined ? [] : ticksAtLevel.slice();

            for (let j = start; j <= end; j++) {
                if (index[j].level === i) {
                    temp.push(index[j]);
                }
            }

            ticksMap.set(i, temp);
        }

        let unsortedTicks: number[] = [];
        for (let k = MAX_LEVEL; k >= 0; k--) {
            const selectedTicks = ticksMap.get(k) ?? [];
            if (selectedTicks.length + unsortedTicks.length > desiredTickCount * 1.5) {
                break;
         