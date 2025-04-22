import * as React from "react";

export function renderSVG(props: any) {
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
            edge.orient === "left"
                ? `M0,0L0,${rectHeight}L${rectWidth},${rectHeight}L${rectWidth + arrowWidth},10L${rectWidth},0L0,0L0,0`
                : `M0,${arrowWidth}L${arrowWidth},${rectHeight}L${rectWidth + arrowWidth},${rectHeight}L${
                      rectWidth + arrowWidth
                  },0L${arrowWidth},0L0,${arrowWidth}`;

        coordinateBase =
            edge.orient === "left" || edge.orient === "right" ? (
                <g transform={`translate(${edge.coordinateBase.edgeXRect},${edge.coordinateBase.edgeYRect})`}>
                    <path
                        d={path}
                        key={1}
                        className="react-financial-charts-text-background"
                        height={rectHeight}
                        width={rectWidth}
                        fill={edge.coordinateBase.fill}
                    />
                </g>
            ) : (
                <rect
                    key={1}
                    className="react-financial-charts-text-background"
    