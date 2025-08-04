import { format } from "d3-format";
import { timeFormat } from "d3-time-format";
import * as React from "react";
import {
    Chart,
    ChartCanvas,
    CrossHairCursor,
    discontinuousTimeScaleProviderBuilder,
    compare,
    LineSeries,
    MouseCoordinateX,
    MouseCoordinateY,
    EdgeIndicator,
    SingleValueTooltip,
    XAxis,
    YAxis,
    withDeviceRatio,
    withSize,
} from "react-financial-charts";
import { IOHLCData, withOHLCData } from "../../data";

interface ChartProps {
    readonly data: IOHLCData[];
    readonly height: number;
    readonly width: number;
    readonly ratio: number;
}

class CompareIndicator extends React.Component<ChartProps> {
    private readonly percentFormat = format(".0%");
    private readonly timeDisplayFormat = timeFormat("%d %b");
    private readonly margin = { left: 0, right: 40, top: 8, 