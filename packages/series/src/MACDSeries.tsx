import { ScaleContinuousNumeric, ScaleTime } from "d3-scale";
import * as React from "react";
import { BarSeries } from "./BarSeries";
import { LineSeries } from "./LineSeries";
import { StraightLine } from "./StraightLine";

export interface MACDSeriesProps {
    readonly className?: string;
    readonly clip?: boolean;
    readonly fillStyle?: {
        divergence: string;
    };
    readonly strokeStyle?: {
        macd: string;
        signal: string;
        zero: string;
    };
    readonly widthRatio?: number;
    readonly width?: number | ((props: { widthRatio: number }, moreProps: any) => number);
    readonly yAccessor: (data: any) => { divergence: number; signal: number; macd: number } | undefined;
    readonly zeroLineStroke?: string;
    readonly zeroLineOpacity?: number;
}

/**
 * The MACD turns two trend-following indicators,