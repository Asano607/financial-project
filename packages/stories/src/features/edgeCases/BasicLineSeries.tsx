import * as React from "react";
import {
    Chart,
    ChartCanvas,
    XAxis,
    YAxis,
    discontinuousTimeScaleProviderBuilder,
    LineSeries,
    withDeviceRatio,
    withSize,
} from "react-financial-charts";
import { IOHLCData } from "../../data";

interface ChartProps {
    readonly data: IOHLCData[];
    readonly height: number;
    readonly width: number;
    readonly ratio: number;
}

class BasicLineSeries extends React.Component<ChartProps> {
    private readonly margin = { left: 0, right: 40, top: 0, bottom: 24 };
    private readonly xScaleProvider = discontinuousTimeScaleProviderBuilder().inputDateAccessor(
        (d: IOHLCData) => d.date,
    );

    public render() {
        const { data: initialData, height, ratio, width } = this.props;

        const { data, xScale, xAccessor, displayXAccessor } = this.xScaleProvider(initialData);

        return (
            <ChartCanvas
        