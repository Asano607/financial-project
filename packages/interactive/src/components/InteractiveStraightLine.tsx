import {
    getStrokeDasharrayCanvas,
    getMouseCanvas,
    GenericChartComponent,
    noop,
    strokeDashTypes,
} from "@react-financial-charts/core";
import * as React from "react";

export interface StraightLineProps {
    readonly x1Value: any;
    readonly x2Value: any;
    readonly y1Value: any;
    readonly y2Value: any;
    readonly interactiveCursorClass?: string;
    readonly strokeStyle: string;
    readonly strokeWidth?: number;
    readonly strokeDasharray?: strokeDashTypes;
    readonly type:
        | "XLINE" // extends from -Infinity to +Infinity
        | "RAY" // extends to +/-Infinity in one direction
        | "LINE"; // extends between the set bounds
    readonly onEdge1Drag?: any; // func
    readonly onEdge2Drag?: any; // func
    readonly onDragStart?: (e: React.MouseEvent, moreProps: any) => void;
    readonly onDrag?: (e: React.MouseEvent, moreProps: any) => void;
    readonly onDragComplete?: (e: React.MouseEve