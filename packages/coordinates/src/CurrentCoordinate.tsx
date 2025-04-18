import { getMouseCanvas, GenericChartComponent } from "@react-financial-charts/core";
import * as React from "react";

export interface CurrentCoordinateProps {
    /**
     * Fill style for the circle.
     */
    readonly fillStyle?: string | ((datum: any) => string);
    /**
     * The radius to draw the circle
     */
    readonly r: number;
    /**
     * Stroke of the circle
     */
    readonly strokeStyle?: string | ((datum: any) => string);
    /**
     * Y accessor to use for the circle.
     */
    readonly yAccessor: (item: any) => number;
}

/**
 * Draws a circle at the current x location of radius `r`.
 */
export class CurrentCoordinate extends React.Component<CurrentCoordinateProps> {
    public static defaultProps = {
        fillStyle: "#2196f3",
        r: 3,
    };

    public render() {
        return (
            <Ge