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
  