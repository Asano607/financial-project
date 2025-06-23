import { getCurrentItem } from "@react-financial-charts/core/lib/utils/ChartDataUtil";
import * as React from "react";
import { isHover, saveNodeType } from "../utils";
import { HoverTextNearMouse, ClickableCircle } from "../components";
import {
    edge1Provider,
    edge2Provider,
    LinearRegressionChannelWithArea,
} from "../components/LinearRegressionChannelWithArea";

export interface EachLinearRegressionChannelProps {
    readonly defaultClassName?: string;
    readonly x1Value: any;
    readonly x2Value: any;
    readonly index?: number;
    readonly appearance: {
        readonly stroke: string;
        readonly strokeWidth: number;
        readonly fill: string;
        readonly edgeStrokeWidth: number;
        readonly edgeStroke: string;
        readonly edgeFill: string;
        readonly r: number;
    };
    readonly edgeInteractiveCursor?: string;
    readonly onDrag?: (e: React.MouseEvent, index: number | undefined, x1y1: { x1Value: any; x2Value: any }) => void;
    readonly onDragComplete?: (e: React.MouseEvent, moreProps: any) => void;
    readonly snapTo?: (datum: any) => number;
    readonly interactive: boolean;
    readonly selected: boolean;
    readonly hoverText: {
        readonly enable: boolean;
        readonly fontFamily: string;
        readonly fontSize: number;
        readonly fill: string;
        readonly text: string;
        readonly bgFill: string;
        readonly bgOpacity: number;
        readonly bgWidth: number | string;
        readonly bgHeight: number | string;
        readonly selectedText: string;
    };
}

interface EachLinearRegressionChannelState {
    hover: boolean;
}

export class EachLinearRegressionChannel extends React.Component<
    EachLinearRegressionChannelProps,
    EachLinearRegressionChannelState
> {
    public static defaultProps = {
        appear