import * as React from "react";
import {
    Annotate,
    ema,
    discontinuousTimeScaleProviderBuilder,
    CandlestickSeries,
    Chart,
    ChartCanvas,
    LabelAnnotation,
    SvgPathAnnotation,
    XAxis,
    YAxis,
    withDeviceRatio,
    withSize,
} from "react-financial-charts";
import { IOHLCData, withOHLCData } from "../../data";

interface ChartProps {
    readonly labelAnnotation?: boolean;
    readonly svgAnnotation?: boolean;
    readonly data: IOHLCData[];
    readonly height: number;
    readonly ratio: number;
    readonly width: number;
}

class Annotated extends React.Component<ChartProps> {
    private readonly labelAnnotation = {
        text: "Monday",
        tooltip: "Go short",
        y: ({ yScale, datum }: any) => yScale(datum.high),
    };
    private readonly svgAnnotation = {
        fill: "#2196f3",
