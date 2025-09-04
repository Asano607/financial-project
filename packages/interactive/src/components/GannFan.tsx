import { pairs } from "d3-array";
import * as React from "react";
import { generateLine, isHovering2 } from "./InteractiveStraightLine";
import { isDefined, isNotDefined, getMouseCanvas, GenericChartComponent } from "@react-financial-charts/core";

export interface GannFanProps {
    readonly startXY: number[];
    readonly defaultClassName?: string;
    readonly endXY: number[];
    readonly fillStyle: Array<string>;
    readonly fontFamily: string;
    readonly fontSize: number;
    readonly fontFill: string;
    readonly interactiveCursorClass?: string;
    readonly onDragStart?: (e: React.MouseEvent, moreProps: any) => void;
    readonly onDrag?: (e: React.MouseEvent, moreProps: any) => void;
    readonly onDragComplete?: (e: React.MouseEvent, moreProps: any) => void;
    readonly onHover?: (e: React.MouseEvent, moreProps: any) => void;
    readonly onUnHover?: (e: React.MouseEvent, moreProps: any) => void;
    readonly selected: boolean;
    readonly strokeStyle: string;
    readonly strokeWidth: number;
    readonly tolerance: number;
}

export class GannFan extends React.Component<GannFanProps> {
    public static defaultProps = {
        strokeWidth: 1,
        tolerance: 4,
        selected: false,
    };

    public render() {
        const { selected, interactiveCursorClass } = this.props;
        const { onDragStart, onDrag, onDragComplete, onHover, onUnHover } = this.props;

        return (
            <GenericChartComponent
                isHover={this.isHover}
                canvasToDraw={getMouseCanvas}
                canvasDraw={this.drawOnCanvas}
                interactiveCursorClass={interactiveCursorClass}
                selected={selected}
                onDragStart={onDragStart}
                onDrag={onDrag}
                onDragComplete={onDragComplete}
                onHover={onHover}
                onUnHover={onUnHover}
                drawOn={["mo