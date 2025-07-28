import * as React from "react";
import {
    discontinuousTimeScaleProviderBuilder,
    LineSeries,
    Chart,
    ChartCanvas,
    CrossHairCursor,
    XAxis,
    YAxis,
    withDeviceRatio,
    withSize,
    Cursor,
    CursorProps,
    CurrentCoordinate,
} from "react-financial-charts";
import { IOHLCData, withOHLCData } from "../../data";

interface ChartProps extends CursorProps {
    readonly crosshair?: boolean;
    readonly data: IOHLCData[];
    readonly height: number;
    readonly ratio: number;
    readonly width: number;
}

class Cursors extends React.Component<ChartProps> {
    private readonly margin = { left: 0, right: 40, top: 0, bottom: 24 };
    private readonly xScaleProvider = discontinuousTimeScaleProviderBuilder().inputDateAccessor(
        (d: IOHLCData) => d.date,
    );