import * as React from "react";
import { IOHLCData } from "./iOHLCData";

interface WithOHLCDataProps {
    readonly data: IOHLCData[];
}

interface WithOHLCState {
    data: IOHLCData[];
    length: number;
}

export function withUpdatingData(initialLength = 120, interval = 1_000) {
    return <TProps extends WithOHLCDataProps>(OriginalComponent: React.ComponentClass<TProps>) => {
        return class WithOHLCData extends React.Component<TProps, WithOHLCState> {
            public interval?: number;

            public constructor(props: TProps) {
                super(props);

                this.state = {
                    data: props.data.slice(0, initialLength),
                    length: initialLength,
                };
            }

            public componentDidMount() {
                this.inter