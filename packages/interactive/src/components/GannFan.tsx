import { pairs } from "d3-array";
import * as React from "react";
import { generateLine, isHovering2 } from "./InteractiveStraightLine";
import { isDefined, isNotDefined, getMouseCanvas, GenericChartComponent } from "@react-financial-charts/core";

export interface GannFanProps {
    readonly startXY: number[];
    readonly defaultClassName?: string;
    readonly endXY: number[];
    readonly fillStyle: Array<string>;
    readonly fontFamily: string;
    readonly fontSize: number;
    readonly fontFill: string;
    readonly interactiveCursorClass?: string;
    readonly onDragStart?: (e: React.MouseEvent, moreProps: any) => void;
    readonly onDrag?: (e: React.MouseEvent, moreProps: any) => void;
    readonly onDragComplete?: (e: React.MouseEvent, moreProps: any) => void;
    readonly onHover?: (e: React.MouseEvent, moreProps: any) => void;
    readonly onUnHover?: (e: React.MouseEvent, moreProps: any) => void;
    readonly selected: boolean;
 