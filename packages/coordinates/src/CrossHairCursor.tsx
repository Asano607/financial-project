import * as React from "react";
import {
    getStrokeDasharrayCanvas,
    strokeDashTypes,
    GenericComponent,
    getMouseCanvas,
    ChartCanvasContext,
} from "@react-financial-charts/core";

const defaultCustomX = (props: CrossHairCursorProps, moreProps: any) => {
    const { xScale, xAccessor, currentItem, mouseXY } = moreProps;
    const { snapX } = props;
    const x = snapX ? Math.round(xScale(xAccessor(currentItem))) : mouseXY[0] + 0.5;
    return x;
};

export interface CrossHairCursorProps {
    readonly customX?: (props: CrossHairCursorProps, moreProps: any) => number;
    readonly snapX?: boolean;
    readonly strokeStyle?: string;
    readonly strokeDasharray?: strokeDashTypes;
    readonly strokeWidth?: number;
}

export class CrossHairCursor extends React.Component<CrossHairCursorProps> {
    pu