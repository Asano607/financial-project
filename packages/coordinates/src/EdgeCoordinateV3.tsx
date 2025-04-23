import * as React from "react";

import { getStrokeDasharray, getStrokeDasharrayCanvas, isDefined } from "@react-financial-charts/core";

export const renderSVG = (props: any) => {
    const { className } = props;

    const edge = helper(props);
    if (edge === null) {
        return null;
    }

    let line;
    let coordinateBase;
    let coordinate;

    if (edge.line !== undefined) {
        line = (
            <line
                className="react-financial-charts-cross-hair"
                stroke={edge.line.stroke}
                strokeDasharray={getStrokeDasharray(edge.line.strokeDasharray)}
                x1={edge.line.x1}
                y1={edge.line.y1}
                x2={edge.line.x2}
                y2={edge.line.y2}
            />
        );
    }
    if (edge.coordinate !== undefined && edge.coordinateBase !== undefined) {
        const { rectWidth, rectHeight, arrowWidth } = edge.coordinateBase;

        const path =
            edge.