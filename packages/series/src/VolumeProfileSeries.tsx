import { ascending, descending, histogram as d3Histogram, max, merge, rollup, sum, zip } from "d3-array";
import { scaleLinear } from "d3-scale";
import * as React from "react";
import {
    accumulatingWindow,
    functor,
    head,
    identity,
    getAxisCanvas,
    GenericChartComponent,
    last,
} from "@react-financial-charts/core";

export interface VolumeProfileSeriesProps {
    readonly absoluteChange: (datum: any) => number;
    readonly bins: number;
    readonly bySession?: boolean;
    readonly fill?: (widthType: { type: "up" | "down"; width: number }) => string;
    readonly maxProfileWidthPercent: number;
    readonly orient?: "left" | "right";
    readonly partialStartOK?: boolean;
    readonly partialEndOK?: boolean;
    readonly sessionBackGround?: string;
    readonly sessionStart: ({ d, i, plotData }: any) => boolean;
    readonly showSessionBackground?: boolean;
    readonly source: (d: number, i: number, data: ArrayLike<