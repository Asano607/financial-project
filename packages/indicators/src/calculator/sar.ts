import { mappedSlidingWindow } from "../utils";
import { SAR as defaultOptions } from "./defaultOptionsForComputation";

function calc(prev: any, now: any) {
    const risingSar = prev.risingSar + prev.af * (prev.risingEp - prev.risingSar);

    const fallingSar = prev.fallingSar - prev.af * (prev.fallingSar - prev.fallingEp);

    const risingEp = Math.max(prev.risingEp, now.high);
    const fallingEp = Math.min(prev.fallingEp, now.low);

    return {
        risingSar,
        fallingSar,
        risingEp,
        fallingEp,
    };
}

export interface SAROptions {
    readonly accelerationFactor: number;
    readonly maxAccelerationFactor: number;
}

export default function () {
    let options = defaultOptions;

    const calculator = (data: any[]) => {
        const { accelerationFactor, maxAccelerationFactor } = options;

        const algorithm = mappedSlidingWindow()
            .windowSize(2)
          