import { format } from "d3-format";
import * as React from "react";
import { getAxisCanvas, GenericChartComponent, functor, strokeDashTypes } from "@react-financial-charts/core";
import { drawOnCanvas } from "./EdgeCoordinateV3";

interface PriceCoordinateProps {
    readonly arrowWidth?: number;
    readonly at?: "bottom" | "top" | "left" | "right";
    readonly displayFormat: (n: number) => string;
    readonly dx?: number;
    readonly fontFamily?: string;
    readonly fontSize?: number;
    readonly fill?: string | ((price: number) => string);
    readonly lineOpacity?: number;
    readonly lineStroke?: string;
    readonly opacity?: number;
    readonly orient?: "bottom" | "top" | "left" | "right";
    readonly price: number;
    readonly rectWidth?: number;
    readonly rectHeight?: number;
    readonly strokeDasharray?: strokeDashTypes;
    readonly stroke?: string;
    readonly strokeOpacity?: number;
 