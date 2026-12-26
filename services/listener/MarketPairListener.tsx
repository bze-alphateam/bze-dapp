import {newMarketBlockHandler} from "./orderBookEvents";
import TmWebSocket from "./WebSocket";

// One unfiltered NewBlock subscription: since chain v8.3.0 the order events are tx events,
// and a "tm.event = 'NewBlock' AND <event attribute>" query only matches block level events.
// It also keeps the shared socket well under CometBFT's default of 5 subscriptions per client.
const NEW_BLOCK_QUERY = "tm.event = 'NewBlock'";
const SUB_ID_NEW_BLOCK = 3;

interface BlockSocket {
    subscribe(id: number, query: string, callback: (e: any) => void): void;
    unsubscribe(id: number): void;
}

class Listener {
    private isStarted: boolean = false;
    private marketId: string = "";
    private marketChangedCallbacks: (() => void)[] = [];

    constructor(private readonly socket: BlockSocket) {
    }

    setMarketId(marketId: string) {
        if (marketId === this.marketId) {
            return;
        }

        if (this.isStarted) {
            this.stop();
        }
        this.marketId = marketId;
    }

    clearAllCallbacks(): void {
        this.marketChangedCallbacks = [];
    }

    // Called once per block that holds at least one order event of the current market.
    addOnMarketChangedCallback(cb: () => void): void {
        this.marketChangedCallbacks.push(cb);
    }

    start(): void {
        if (this.isStarted || this.marketId === "") {
            return;
        }

        this.socket.subscribe(SUB_ID_NEW_BLOCK, NEW_BLOCK_QUERY, newMarketBlockHandler(this.marketId, () => {
            for (const cb of this.marketChangedCallbacks) {
                cb();
            }
        }));

        this.isStarted = true;
    }

    stop(): void {
        if (!this.isStarted) {
            return;
        }

        this.socket.unsubscribe(SUB_ID_NEW_BLOCK);
        this.isStarted = false;
    }
}

const MarketPairListener = new Listener(TmWebSocket);

export default MarketPairListener;
