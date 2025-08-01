import { format } from "d3-format";
import { timeFormat } from "d3-time-format";
import * as React from "react";
import {
    ema,
    discontinuousTimeScaleProviderBuilder,
    CandlestickSeries,
    LineSeries,
    Chart,
    ChartCanvas,
    XAxis,
    YAxis,
    OHLCTooltip,
    HoverTooltip,
    withDeviceRatio,
    withSize,
} from "react-financial-charts";
import { IOHLCData, withOHLCData } from "../../data";

interface ChartProps {
    readonly data: IOHLCData[];
    readonly height: number;
    readonly ratio: number;
    readonly width: number;
}

class Tooltips extends React.Component<ChartProps> {
    private readonly dateFormat = timeFormat("%Y-%m-%d");
    private readonly margin = { left: 0, right: 48, top: 0, bottom: 24 };
    private readonly numberFormat = format(".2