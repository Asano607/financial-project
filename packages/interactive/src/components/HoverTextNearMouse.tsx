import * as React from "react";
import { isDefined, GenericChartComponent } from "@react-financial-charts/core";

const PADDING = 10;
const MIN_WIDTH = PADDING;

export interface HoverTextNearMouseProps {
    readonly fontFamily?: string;
    readonly fontSize?: number;
    readonly fill?: string;
    readonly text?: string;
    readonly bgFill?: string;
    readonly bgOpacity?: number;
    readonly bgWidth: number | string;
    readonly bgHeight: number | string;
    readonly show: boolean;
}

interface HoverTextNearMouseState {
    textHeight?: number;
    textWidth?: number;
}

export class HoverTextNearMouse extends React.Component<HoverTextNearMouseProps, HoverTextNearMouseState> {
    public static defaultProps = {
        fontFamily: "-apple-system, system-ui, Roboto, 'Helvetica Neue', Ubuntu, sans-serif",
        fontSize: 12,
        fill: "#000000",
        bgFill: "#FA9325",
        bgOpacity: 0.5,
    };

    private reado