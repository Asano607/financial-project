import {
    getClosestItemIndexes,
    getStrokeDasharrayCanvas,
    strokeDashTypes,
    getAxisCanvas,
    getMouseCanvas,
    GenericChartComponent,
    MoreProps,
} from "@react-financial-charts/core";
import { line, CurveFactoryLineOnly, CurveFactory } from "d3-shape";
import * as React from "react";

export interface LineSeriesProps {
    readonly canvasClip?: (context: CanvasRenderingContext2D, moreProps: any) => void;
    /**
     * Wether to connect the line between undefined data points.
     */
    readonly connectNulls?: boolean;
    /**
     * A factory for a curve generator for the line.
     */
    readonly curve?: CurveFactory | CurveFactoryLineOnly;
    /**
     * Function to decide if a data point has been defined.
     */
    readonly defined?: (d: number | undefined) => boolean;
    /**
     * Whether to highlight the line when within the `hoverTolerance`.
     */
    readonly highlightOnHover?: boolean;
    /**
     * Width t