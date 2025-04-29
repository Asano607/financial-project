import * as React from "react";

export interface ICanvasContexts {
    readonly bg?: CanvasRenderingContext2D;
    readonly axes?: CanvasRenderingContext2D;
    readonly mouseCoord?: CanvasRenderingContext2D;
}

export interface CanvasContainerProps {
    readonly height: number;
    readonly ratio: number;
    readonly style?: React.CSSProperties;
    readonly width: number;
}

export class CanvasContainer extends React.PureComponent<CanvasContainerProps> {
    private readonly bgRef = React.createRef<HTMLCanvasElement>();
    private readonly axesRef = React.createRef<HTMLCanvasElement>();
    private readonly mouseRef = React.createRef<HTMLCanvasElement>();

    public getCanvasContexts(): ICanvasContexts {
        return {
            bg: this.bgRef.current?.getContext("2d") ?? undefined,
            axes: this.axesRef.current?