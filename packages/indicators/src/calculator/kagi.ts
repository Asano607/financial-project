import { functor, merge, path } from "../utils";
import atr from "./atr";
import { Kagi as defaultOptions } from "./defaultOptionsForComputation";

export default function () {
    let options = defaultOptions;
    let dateAccessor = (d: any) => d.date;
    let dateMutator = (d: any, date: any) => {
        d.date = date;
    };

    const calculator = (data: any[]) => {
        const { reversalType, windowSize, reversal, sourcePath } = options;

        const source = path(sourcePath);

        let reversalThreshold: any;

        if (reversalType === "ATR") {
            const atrAlgorithm = atr().options({ windowSize });

            const atrCalculator = merge()
                .algorithm(atrAlgorithm)
                .merge((d: any, c: any) => {
                    d["atr" + windowSize] = c;
                });

            atrCalculator(data);
            reversalThreshold = (d: any) => d["atr" + windowSize];
        } else {
            reversalThreshold = functor(reversal);
        }

        const kagiData: any[] = [];

        let prevPeak: any;
        let prevTrough: any;
        let direction: any;

        let line: {
            added?: any;
            date?: any;
            from?: any;
            to?: any;
            open?: number;
            high?: number;
            low?: number;
            close?: number;
            current?: any;
            changePoint?: any;
            changeTo?: any;
            volume?: number;
            reverseAt?: any;
            startAs?: any;
            startOfYear?: any;
            startOfQuarter?: any;
            startOfMonth?: any;
            startOfWeek?: any;
        } = {};

        data.forEach(function (d) {
            if (line.from === undefined) {
                dateMutator(line, dateAccessor(d));
                line.from = dateAccessor(d);

                if (!line.open) {
                    line.open = d.open;
                }
                line.high = d.high;
                line.low = d.low;
                if (!line.close) {
                    line.close = source(d);
                }
                line.startOfYear = d.startOfYear;
                line.startOfQuarter = d.startOfQuarter;
                line.startOfMonth = d.startOfMonth;
                line.startOfWeek = d.startOfWeek;
            }

            if (!line.startOfYear) {
                line.startOfYear = d.startOfYear;
                if (line.startOfYear) {
                    line.date = d.date;
                }
            }

            if (!line.startOfQuarter) {
                line.startOfQuarter = d.startOfQuarter;
                if (line.startOfQuarter && !line.startOfYear) {
                    line.date = d.date;
                }
            }

            if (!line.startOfMonth) {
                line.startOfMonth = d.startOfMonth;
            