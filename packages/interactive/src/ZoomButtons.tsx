import { ChartContext, last } from "@react-financial-charts/core";
import { interpolateNumber } from "d3-interpolate";
import * as React from "react";

export interface ZoomButtonsProps {
    readonly fill: string;
    readonly fillOpacity: number;
    readonly heightFromBase: number;
    readonly onReset?: () => void;
    readonly r: number;
    readonly stroke: string;
    readonly strokeWidth: number;
    readonly textFill: string;
    readonly zoomMultiplier: number;
}

export class ZoomButtons extends React.Component<ZoomButtonsProps> {
    public static defaultProps = {
        fill: "#ffffff",
        fillOpacity: 0.75,
        heightFromBase: 32,
        r: 16,
        stroke: "#e0e3eb",
        strokeWidth: 1,
        textFill: "#000000",
        zoomMultiplier: 1.5,
    };

    public static contextType = ChartContext;

    private interval?: number;

    public render() {
        const { chartConfig } = this.context;

        const { width, height } = chartConfig;

        const { heightFromBase, r, fill, fillOpacity, onReset, stroke, strokeWidth, textFill } = this.props;

        const centerX = Math.round(width / 2);
        const y = height - heightFromBase;

        const zoomOutX = centerX - 16 - r * 2;
        const zoomInX = centerX - 8;
        const resetX = centerX + 16 + r * 2;

        return (
            <g className="react-financial-charts-zoom-buttons">
                <circle
                    className="react-financial-charts-button"
                    cx={zoomOutX - r / 2}
                    cy={y + r / 2}
                    fill={fill}
                    fillOpacity={fillOpacity}
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                    r={r}
                />
                <g transform={`t