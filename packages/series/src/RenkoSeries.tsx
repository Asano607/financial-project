import { ScaleContinuousNumeric } from "d3-scale";
import * as React from "react";
import { isDefined, getAxisCanvas, GenericChartComponent } from "@react-financial-charts/core";

export interface RenkoSeriesProps {
    readonly clip?: boolean;
    readonly fill?: {
        up: string;
        down: string;
        partial: string;
    };
    readonly stroke?: {
        up: string;
        down: string;
    };
    readonly yAccessor?: (data: any) => any;
}

export class RenkoSeries extends React.Component<RenkoSeriesProps> {
    public static defaultProps = {
        clip: true,
        fill: {
            up: "#26a69a",
            down: "#ef5350",
            partial: "#4682B4",
        },
        stroke: {
            up: "none",
            down: "none",
        },
        yAccessor: (d: any) => 