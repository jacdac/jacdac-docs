import useBus from "../../jacdac/useBus"
import useChange from "../../jacdac/useChange"
import IFrameBridgeClient from "./iframebridgeclient"

/**
 * Forward Education: true when the MakeCode project running in the simulator
 * depends on the FIFA Foundation extension (fwd-fifa). Used to pick
 * display defaults that suit that programme (distance in cm, primary level).
 */
export function isFwdFifaDependency(dependencies: Record<string, string>) {
    if (!dependencies) return false
    return Object.entries(dependencies).some(
        ([name, source]) =>
            name === "fwd-fifa" || /pxt-fwd-fifa(#|$)/i.test(source || "")
    )
}

export default function useFwdFifaProject(): boolean {
    const bus = useBus()
    const bridge = bus?.nodeData[IFrameBridgeClient.DATA_ID] as
        | IFrameBridgeClient
        | undefined
    return useChange(bridge, _ => isFwdFifaDependency(_?.dependencies)) || false
}
