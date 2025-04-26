import * as React from "react";
import { getMouseCanvas, GenericChartComponent } from "@react-financial-charts/core";

interface MouseCoordinateXV2Props {
    readonly at?: "bottom" | "top";
    readonly bg: {
        readonly fill: string | ((moreProps: any, ctx: CanvasRenderingContext2D) => string);
        readonly stroke: string | ((moreProps: any, ctx: CanvasRenderingContext2D) => string);
        readonly strokeWidth: number | ((moreProps: any) => number);
        readonly padding: {
            left: number;
            right: number;
            top: number;
            bottom: number;
        };
    };
    readonly drawCoordinate: (ctx: CanvasRenderingContext2D, shape: any, props: any, moreProps: any) => void;
    readonly displayFormat: (value: number) => string;
    readonly dx: number;
    readonly dy: number;
   