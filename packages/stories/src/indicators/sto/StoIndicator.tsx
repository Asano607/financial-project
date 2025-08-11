import { format } from "d3-format";
import { timeFormat } from "d3-time-format";
import * as React from "react";
import {
    Chart,
    ChartCanvas,
    CrossHairCursor,
    discontinuousTimeScaleProviderBuilder,
    MouseCoordinateX,
    MouseCoordinateY,
    stochasticOscillator,
    StochasticSeries,
    StochasticTooltip,
    withDeviceRatio,
    withSize,
    XAxis,
    YAxis,
} from "react-financial-charts";
import { IOHLCData, withOHLCData } from "../../data";

interface ChartProps {
    readonly data: IOHLCData[];
    readonly height: number;
    readonly width: number;
    readonly ratio: number;
}

class StoIndicator extends React.Component<ChartProps> {
    private readonly displayFormat = format(".2f");
    private readonly timeDisplayFormat = timeFormat("%d %b");
    private readonly margin = { left: 0, right: 40, top: 0, bottom: 24 };
    private readonly xScaleProvider = discontinuousTimeScaleProviderBuilder().inputDateAccessor(
        (d: IOHLCData) => d.date,
    );

    public render() {
        const { data: initialData, height, ratio, width } = this.props;

        const slowSTO = stochasticOscillator()
            .options({ windowSize: 14, kWindowSize: 3, dWindowSize: 3 })
            .merge((d: any, c: any) => {
                d.slowSTO = c;
            })
            .accessor((d: any) => d.slowSTO);
        const fastSTO = stochasticOscillator()
            .options({ windowSize: 14, kWindowSize: 1, dWindowSize: 3 })
            .merge((d: any, c: any) => {
                d.fastSTO = c;
            })
            .accessor((d: any) => d.fastSTO);
        const fullSTO = stochasticOscillator()
            .options({ windowSize: 14, kWindowSize: 3, dWindowSize: 4 })
            .merge((d: any, c: any) => {
                d.fullSTO = c;
            })
            .accessor((d: any) => d.