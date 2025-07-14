import { group } from "d3-array";
import * as React from "react";
import { functor, isDefined, getAxisCanvas, GenericChartComponent } from "@react-financial-charts/core";

interface IOHLC {
    readonly close?: number;
    readonly high?: number;
    readonly low?: number;
    readonly open?: number;
}

export interface OHLCSeriesProps {
    readonly clip?: boolean;
    readonly stroke?: string | ((datum: any) => string);
    readonly strokeWidth?: number;
    readonly yAccessor: (datum: any) => IOHLC;
}

export class OHLCSeries extends React.Component<OHLCSeriesProps> {
    public static defaultProps = {
        yAccessor: (d: any) => ({ open: d.open, high: d.high, low: d.low, close: d.close }),
        classNames: (d: any) => (isDefined(d.absoluteChange) ? (d.absoluteChange > 0 ? "up" : "down") : "firstbar"),
        stroke: (d: any) => (isDefined(d.absoluteChange) ? (d.absoluteChange > 0 ? "#26a69a" : "#ef5350") : "#000000"),
        strokeWidth: 1,
        clip: true,
    };

    public render() {
        const { clip } = this.props;

        return (
            <GenericChartComponent
                canvasToDraw={getAxisCanvas}
                canvasDraw={this.drawOnCanvas}
                clip={clip}
                drawOn={["pan"]}
            />
        );
    }

    private readonly drawOnCanvas = (ctx: CanvasRenderingContext2D, moreProps: any) => {
        const {
            xAccessor,
            xScale,
            chartConfig: { yScale },
            plotData,
        } = moreProps;

        const barData = this.getOHLCBars(this.props, xAccessor, xScale, yScale, plotData);

        this.drawBarDataOnCanvas(ctx, barData);
    };

    private readonly getOHLCBars = (
        props: OHLCSeriesProps,
        xAccessor: any,
        xScale: any,
        yScale: any,
        plotData: any,
    ) => {
        const { stroke: strokeProp, strokeWidth: strokeWidthPr