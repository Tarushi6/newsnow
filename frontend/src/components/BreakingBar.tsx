import { getBreaking } from "@/lib/api";
import LiveTicker from "./LiveTicker";

export default async function BreakingBar() {
    const items = await getBreaking();
    return <LiveTicker initial={items} />;
}