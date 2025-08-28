import * as React from "react";
import { ToolTipText } from "./ToolTipText";
import { ToolTipTSpanLabel } from "./ToolTipTSpanLabel";

export type layouts = "horizontal" | "horizontalRows" | "horizontalInline" | "vertical" | "verticalRows";

export interface SingleTooltipProps {
    readonly origin: [number, number];
    readonly yLabel: string;
    readonly yValue: string;
    readonly onClick?: (event: React.MouseEvent, details: any) => void;
    readonly fontFamily?: string;
    readonly fontSize?: number;
    readonly fontWeight?: number;
    readonly labelFill: string;
    readonly valueFill: string;
    readonly forChart: number | string;
    readonly options: any;
    readonly layout: layouts;
    readonly withShape: boolean;
}

export class SingleTooltip extends React.Component<SingleTooltipProps> {
    public static defaultProps = {
    