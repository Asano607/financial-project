import * as React from "react";
import {
    discontinuousTimeScaleProviderBuilder,
    CandlestickSeries,
    Chart,
    ChartCanvas,
    XAxis,
    YAxis,
    withDeviceRatio,
    withSize,
    IZoomAnchorOptions,
} from "react-financial-charts";
import { IOHLCData, withOHLCData } from "../../data";

interface ChartProps {
    readonly clamp?: boolean;
    readonly data: IOHLCData[];
    readonly disableInteraction?: boolean;
    readonly disablePan?: boolean;
    readonly disableZoom?: boolean;
    readonly height: number;
    readonly ratio: number;
    readonly width: number;
    readonly zoomAnchor?: (options: IZoomAnchorOptions<any>) => number | Date;
}

class Interaction extends React.Component<ChartProps> {
    private readonly margin = { left: 0, right: 40, top: 0, bottom: 24 };
    private readonly xScaleProvider = discontinuousTimeScaleProvi