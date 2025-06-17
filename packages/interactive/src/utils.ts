import { isDefined, isNotDefined, mapObject } from "@react-financial-charts/core";

export function getValueFromOverride(override: any, index: any, key: any, defaultValue: any) {
    if (isDefined(override) && override.index === index) {
        return override[key];
    }
    return defaultValue;
}

export function terminate() {
    // @ts-ignore
    this.setState({
        current: null,
        override: null,
    });
}

export function saveNodeType(type: any) {
    return (node: any) => {
        // @ts-ignore
        if (isDefined(this.nodes)) {
            // @ts-ignore
            if (isNotDefined(node) && isDefined(this.nodes[type])) {
                // @ts-ignore
                delete this.nodes[type];
            } else {
                // @ts-ignore
                this.nodes[type] = node;
            }
        } else {
            // @ts-ignore
            this.nodes = [];
        }
    };
}
export function i