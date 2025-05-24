import { functor, merge } from "../utils";
import atr from "./atr";
import { Renko as defaultOptions } from "./defaultOptionsForComputation";

export default function () {
    let options = defaultOptions;

    let dateAccessor = (d: any) => d.date;
    let dateMutator = (d: any, date: any) => {
        d.date = date;
    };

    const calculator = (rawData: any[]) => {
        const { reversalType, fixedBrickSize, sourcePath, windowSize } = options;

        const source =
            sourcePath === "high/low"
                ? (d: any) => ({ high: d.high, low: d.low })
                : (d: any) => ({ high: d.close, low: d.close });

        const pricingMethod = source;
        let brickSize: any;

        if (reversalType === "ATR") {
            const atrAlgorithm = atr().options({ windowSize });

            const atrCalculator = merge()
                .algorithm(atrAlgorithm)
                .merge((d: any, c: any) => {
                    d["atr" + windowSize] = c;
                });

            atrCalculator(rawData);
            brickSize = (d: any) => d["atr" + windowSize];
        } else {
            brickSize = functor(fixedBrickSize);
        }

        const renkoData: any[] = [];

        let index = 0;
        let prevBrickClose = rawData[index].open;
        let prevBrickOpen = rawData[index].open;
        let brick: {
            added?: any;
            date?: any;
            direction?: any;
            from?: any;
            fromDate?: any;
            to?: any;
            toDate?: any;
            open?: number;
            high?: number;
            low?: number;
            close?: number;
            fullyFormed?: any;
            current?: any;
            changePoint?: any;
            changeTo?: any;
            volume?: number;
            reverseAt?: any;
            startAs?: any;
            startOfYear?: any;
            startOfQuarter?: any;
            startOfMonth?: any;
  