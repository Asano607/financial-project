import { functor, GenericChartComponent, last, MoreProps } from "@react-financial-charts/core";
import { format } from "d3-format";
import * as React from "react";
import { ToolTipText } from "./ToolTipText";
import { ToolTipTSpanLabel } from "./ToolTipTSpanLabel";

export interface SingleMAToolTipProps {
    readonly color: string;
    readonly displayName: string;
    readonly fontFamily?: string;
    readonly fontSize?: number;
    readonly fontWeight?: number;
    readonly forChart: number | string;
    readonly labelFill?: string;
    readonly labelFontWeight?: number;
    readonly onClick?: (event: React.MouseEvent<SVGRectElement, MouseEvent>, details: any) => void;
    readonly options: any;
    readonly origin: [number, number];
    readonly textFill?: string;
    readonly value: string;
}

export class SingleMAToolTip extends React.Component<SingleMAToolTipProps> {
    public render() {
        c