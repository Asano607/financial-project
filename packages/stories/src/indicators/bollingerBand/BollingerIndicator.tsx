import * as React from "react";
import {
    bollingerBand,
    BollingerSeries,
    BollingerSeriesProps,
    BollingerBandTooltip,
    CandlestickSeries,
    discontinuousTimeScaleProviderBuilder,
    Chart,
    ChartCanvas,
    XAxis,
    YAxis,
    withDeviceRatio,
    withSize,
} from "react-financial-charts";
import { IOHLCData, withOHLCData } from "../../data";

interface ChartProps extends Pick<BollingerSeriesProps, "fillStyle"> {
    readonly data: IOHLCData[];
    readonly height: number;
    readonly ratio: number;
    readonly width: number;
}

class BollingerIndicator extends React.Component<ChartProps> {
    private readonly margin = { left: 0, right: 40, top: 8, bottom: 24 };
    private readonly xScaleProvider = discontinuousTimeScaleProviderBuilder().inputDateAccessor(
    