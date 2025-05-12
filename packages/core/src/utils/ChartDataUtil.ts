import { extent } from "d3-array";
import { ScaleContinuousNumeric, scaleLinear, ScaleTime } from "d3-scale";
import flattenDeep from "lodash.flattendeep";
import * as React from "react";
import type { ChartProps } from "../Chart";

import { functor, getClosestItem, isNotDefined, isObject, last, mapObject, shallowEqual, zipper } from "./index";

export interface ChartConfig {
    id: number | string;
    // readonly origin: number[] | ((width: number, height: number) => number[]);
    readonly origin: number[];
    readonly padding: number | { top: number; bottom: number };
    readonly originalYExtentsProp?: number[] | ((data: any) => number) | ((data: any) => number[]);
    readonly yExtents?: number[] | ((data: any) => number) | ((data: any) => number[]);
    readonly yExtentsCalculator?: (options: {
        plotData: any[];
        xDomain: any;
        xAccessor: any;
        displayXAccessor: any;
        fullData: any[];
    }) => number[];
    readonly flipYScale?: boolean;
    readonly yScale: ScaleContinuousNumeric<number, number>;
    readonly yPan: boolean;
    readonly yPanEnabled: boolean;
    readonly realYDomain?: number[];
    readonly width: number;
    readonly height: number;
    mouseCoordinates?: { at: string; format: () => unknown };
}

export const ChartDefaultConfig = {
    flipYScale: false,
    id: 0,
    origin: [0, 0],
    padding: 0,
    yPan: true,
    yPanEnabled: false,
    yScale: scaleLinear(),
};

export function getChartOrigin(origin: any, contextWidth: number, contextHeight: number) {
    const originCoordinates = typeof origin === "function" ? origin(contextWidth, contextHeight) : origin;

    return originCoordinates;
}

export function getDimensions({ width, height }: any, chartProps: any) {
    const chartHeight = chartProps.height || height;

    return {
        availableHeight: height,
        width,
        height: chartHeight,
    };
}

function values(func: any) {
    return (d: any) => {
        const obj = func(d);
        if (isObject(obj)) {
            return mapObject(obj);
        }
        return obj;
    };
}

function isArraySize2AndNumber(yExtentsProp: any): yExtentsProp is [number, number] {
    if (Array.isArray(yExtentsProp) && yExtentsProp.length === 2) {
        const [a, b] = yExtentsProp;
        return typeof a === "number" && typeof b === "number";
    }

    return false;
}

const isChartProps = (props: ChartProps | any | undefined): props is ChartProps => {
    if (props === undefined) {
        return false;
    }

    const chartProps = props as ChartProps;
    if (chartProps.id === undefined) {
        return false;
    }

    return true;
};

export function getNewChartConfig(innerDimension: any, children: any, existingChartConfig: ChartConfig[] = []) {
    return React.Children.map(children, (each): ChartConfig | undefined => {
        if (!each || !isChartProps(each.props)) {
            return undefined;
        }
        const chartProps = {
            ...ChartDefaultConfig,
            ...(each.props as ChartProps),
        };

        const {
            id,
            origin,
            padding,
            yExtents: yExtentsProp,
            yScale: yScaleProp = ChartDefaultConfig.yScale,
            flipYScale,
            yExtentsCalculator,
        } = chartProps;

        const yScale = yScaleProp.copy();
        const { width, height, availableHeight } = getDimensions(innerDimension, chartProps);

        const { yPan } = chartProps;
        let { yPanEnabled } = chartProps;
        const yExtents = yExtentsProp
            ? (Array.isArray(yExtentsProp) ? yExtentsProp : [yExtentsProp]).map(functor)
            : undefined;

        const prevChartConfig = existingChartConfig.find((d) => d.id === id);

        if (isArraySize2AndNumber(yExtentsProp)) {
            if (
                !!prevChartConfig &&
                prevChartConfig.yPan &&
                prevChartConfig.yPanEnabled &&
                yPan &&
                yPanEnabled &&
                shallowEqual(prevChartConfig.originalYExtentsProp, yExtentsProp)
            ) {
                yScale.domain(prevChartConfig.yScale.domain());
            } else {
                const [a, b] = yExtentsProp;
                yScale.domain([a, b]);
            }
        } else if (!!prevChartConfig && prevChartConfig.yPanEnabled) {
            if (isArraySize2AndNumber(prevChartConfig.originalYExtentsProp)) {
                // do nothing
            } else {
                yScale.domain(prevChartConfig.yScale.domain());
                yPanEnabled = true;
            }
        }

        return {
            id,
            origin: functor(origin)(width, availableHeight),
            padding,
            originalYExtentsProp: yExtentsProp,
            yExtents,
            yE