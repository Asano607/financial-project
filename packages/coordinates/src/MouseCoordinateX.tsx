import * as React from "react";
import { isNotDefined, getMouseCanvas, GenericChartComponent } from "@react-financial-charts/core";
import { drawOnCanvas } from "./EdgeCoordinateV3";

export interface MouseCoordinateXProps {
    readonly at?: "bottom" | "top";
    readonly customX: (props: MouseCoordinateXProps, moreProps: any) => { x: number; coordinate: string };
    readonly displayFormat: (item: any) => string;
    readonly fill?: string;
    readonly fitToText?: boolean;
    readonly fontFamily?: string;
    readonly fontSize?: number;
    readonly opacity?: number;
    readonly orient?: "bottom" | "top";
    readonly rectRadius?: number;
    readonly rectWidth?: number;
    readonly rectHeight?: number;
    readonly snapX?: boolean;
    readonly stroke?: string;
    readonly strokeOpacity?: number;
    readonly strokeWidth?: number;
    readonly textFill?: string;
    readonly yAxisPad?: number;
}

const defaultCustomX = 