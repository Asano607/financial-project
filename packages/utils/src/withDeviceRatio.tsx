import * as React from "react";

export interface WithRatioProps {
    readonly ratio: number;
}

export interface WithRatioState {
    ratio: number;
}

export const withDeviceRatio = () => {
    return <TProps extends WithRatioProps>(OriginalComponent: React.ComponentClass<TProps>) => {
        return class WithRatio extends React.Component<Omit<TProps, "ratio">, WithRatioState> {
            public readonly ref = React.createRef<HTMLCanvasElement>();

            public componentDidMount() {
                const { current } = this.ref;
                if (current === null) {
                    this.setState({
                        ratio: 1,
                    });

                    return;
                }

                const context: any = current.getContext("2d");

                const { dev