import * as React from "react";
import { isDefined, isNotDefined, noop } from "@react-financial-charts/core";
import { HoverTextNearMouse, MouseLocationIndicator } from "./components";
import { isHoverForInteractiveType, saveNodeType, terminate } from "./utils";
import { EachFibRetracement } from "./wrapper";

interface FibonacciRetracementProps {
    readonly enabled: boolean;
    readonly width?: number;
    readonly onStart?: (moreProps: any) => void;
    readonly onComplete?: (e: React.MouseEvent, newRetracements: any[], moreProps: any) => void;
    readonly onSelect?: (e: React.MouseEvent, interactives: any[], moreProps: any) => void;
    readonly type:
        | "EXTEND" // extends from -Infinity to +Infinity
        | "RAY" // extends to +/-Infinity in one direction
        | "BOUND"; // extends between the set bounds
    readonly hoverText: object;
    readonly currentPositionStroke?: string;
    readonly currentPositionStrokeWidth?: number;
    readonly currentPositionOpacity?: number;
    readonly currentPositionRadius?: number;
    readonly retracements: any[];
    readonly appearance: {
        readonly strokeStyle: string;
        readonly strokeWidth: number;
        readonly fontFamily: string;
        readonly fontSize: number;
        readonly fontFill: string;
        readonly edgeStroke: string;
        readonly edgeFill: string;
        readonly nsEdgeFill: string;
        readonly edgeStrokeWidth: number;
        readonly r: number;
    };
}

interface FibonacciRetracementState {
    current?: any;
    override?: any;
}

export class FibonacciRetracement extends React.Component<FibonacciRetracementProps, FibonacciRetracementState> {
    public static defaultProps = {
        enabled: true,
        type: "RAY",
        retracements: [],
        onSelect: noop,
        hoverText: {
