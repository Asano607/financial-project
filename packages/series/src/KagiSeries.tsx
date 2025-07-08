import * as React from "react";
import { isDefined, isNotDefined, getAxisCanvas, GenericChartComponent } from "@react-financial-charts/core";

export interface KagiSeriesProps {
    /**
     * Current value stroke
     */
    readonly currentValueStroke?: string;
    /**
     * Fill values.
     */
    readonly fill: {
        yang: string;
        yin: string;
    };
    /**
     * Stroke values.
     */
    readonly stroke: {
        yang: string;
        yin: string;
    };
    /**
     * Stroke width.
     */
    readonly strokeWidth?: number;
}

/**
 * `KagiSeries` tracks price movement mostly independantly of time.
 */
export class KagiSeries extends React.Component<KagiSeriesProps> {
    public static defaultProps = {
        currentValueStroke: "#000000",
        fill: {
            yang: "none",
         