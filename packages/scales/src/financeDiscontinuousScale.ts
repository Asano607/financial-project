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
        if (range === undefined