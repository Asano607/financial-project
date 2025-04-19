import {
    ChartCanvasContext,
    first,
    GenericComponent,
    getMouseCanvas,
    getStrokeDasharrayCanvas,
    last,
    strokeDashTypes,
} from "@react-financial-charts/core";
import * as React from "react";

export interface CursorProps {
    readonly customX?: (props: CursorProps, moreProps: any) => number;
    readonly disableYCursor?: boolean;
    readonly snapX?: boolean;
    readonly strokeDasharray?: strokeDashTypes;
    readonly strokeStyle?: string;
    readonly useXCursorShape?: boolean;
    readonly xCursorShapeFillStyle?: string | ((currentItem: any) => string);
    readonly xCursorShapeStrokeStyle?: string | ((currentItem: any) => string);
    readonly xCursorShapeStrokeDasharray?: strokeDashTypes;
}

const defaultCustomSnapX = (props: CursorProps, moreProps: any) => {
    const { xScale, xAccessor, currentItem, mouseXY } = moreProps;
    const { snapX } = props;
    const x = snapX ? Math.round(xScale(xAccessor(currentItem))) : mo