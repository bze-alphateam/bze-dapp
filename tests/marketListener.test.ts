import {describe, expect, it, vi} from "vitest";
import {MarketListener} from "../services/listener/MarketListener";
import {newBlockV830} from "./fixtures/newBlockV830";

const FMC_MARKET = "factory/bze1p69yhn073fcz36dctksrf7ekdgjnuy47mel4sh/ufmc/ubze";
const IBC_MARKET = "ibc/ED07A3391A112B175915CD8FAF43A2DA8E4790EDE12566649D0C2F97716B8518/ubze";

// in-memory socket: records subscriptions and delivers frames to the live ones
class FakeSocket {
    subscribed: Array<{ id: number; query: string }> = [];
    unsubscribed: number[] = [];
    private callbacks = new Map<number, (e: any) => void>();

    subscribe(id: number, query: string, callback: (e: any) => void): void {
        this.subscribed.push({id, query});
        this.callbacks.set(id, callback);
    }

    unsubscribe(id: number): void {
        this.unsubscribed.push(id);
        this.callbacks.delete(id);
    }

    deliver(frame: any): void {
        for (const cb of this.callbacks.values()) {
            cb(frame);
        }
    }

    get active(): number {
        return this.callbacks.size;
    }
}

const startedListener = (marketId: string) => {
    const socket = new FakeSocket();
    const listener = new MarketListener(socket);
    const onChanged = vi.fn();
    listener.setMarketId(marketId);
    listener.addOnMarketChangedCallback(onChanged);
    listener.start();

    return {socket, listener, onChanged};
};

describe("MarketListener", () => {
    it("subscribes once to every NewBlock, with no event filter", () => {
        const {socket} = startedListener(IBC_MARKET);

        expect(socket.subscribed).toHaveLength(1);
        expect(socket.subscribed[0].query).toBe("tm.event = 'NewBlock'");
    });

    it("adds nothing on a second start", () => {
        const {socket, listener} = startedListener(IBC_MARKET);
        listener.start();

        expect(socket.subscribed).toHaveLength(1);
        expect(socket.active).toBe(1);
    });

    it("does not subscribe without a market", () => {
        const socket = new FakeSocket();
        new MarketListener(socket).start();

        expect(socket.subscribed).toHaveLength(0);
    });

    it("unsubscribes on a market switch and subscribes once again on start", () => {
        const {socket, listener, onChanged} = startedListener(IBC_MARKET);

        listener.setMarketId(FMC_MARKET);
        expect(socket.unsubscribed).toHaveLength(1);
        expect(socket.active).toBe(0);

        listener.start();
        expect(socket.subscribed).toHaveLength(2);
        expect(socket.active).toBe(1);

        // the new subscription follows the new market
        socket.deliver({result: {data: {value: {result_finalize_block: {events: [], tx_results: [{code: 0, events: [
            {type: "bze.tradebin.OrderSavedEvent", attributes: [{key: "market_id", value: JSON.stringify(IBC_MARKET)}]},
        ]}]}}}}});
        expect(onChanged).not.toHaveBeenCalled();
        socket.deliver(newBlockV830);
        expect(onChanged).toHaveBeenCalledTimes(1);
    });

    it("fires the callback once for a matching block and never for others", () => {
        const {socket, onChanged} = startedListener(IBC_MARKET);

        socket.deliver(newBlockV830);
        expect(onChanged).toHaveBeenCalledTimes(1);

        socket.deliver({result: {data: {value: {result_finalize_block: {events: [], tx_results: []}}}}});
        expect(onChanged).toHaveBeenCalledTimes(1);
    });

    it("unsubscribes on stop", () => {
        const {socket, listener, onChanged} = startedListener(IBC_MARKET);

        listener.stop();
        expect(socket.unsubscribed).toEqual([socket.subscribed[0].id]);
        expect(socket.active).toBe(0);

        socket.deliver(newBlockV830);
        expect(onChanged).not.toHaveBeenCalled();
    });
});
