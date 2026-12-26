import {describe, expect, it, vi} from "vitest";
import {newMarketBlockHandler} from "../services/listener/orderBookEvents";
import {newBlockV830} from "./fixtures/newBlockV830";

const FMC_MARKET = "factory/bze1p69yhn073fcz36dctksrf7ekdgjnuy47mel4sh/ufmc/ubze";
const IBC_MARKET = "ibc/ED07A3391A112B175915CD8FAF43A2DA8E4790EDE12566649D0C2F97716B8518/ubze";

const orderEvent = (type: string, marketId: string, quoted = true) => ({
    type: `bze.tradebin.${type}`,
    attributes: [
        {key: "market_id", value: quoted ? JSON.stringify(marketId) : marketId, index: true},
        {key: "order_type", value: "\"buy\"", index: true},
        {key: "msg_index", value: "0", index: true},
    ],
});

// a NewBlock frame as chain v8.3.0 sends it: order events inside the tx results
const v830Frame = (txResults: any[], key = "tx_results", blockEvents: any[] = []) => ({
    jsonrpc: "2.0",
    id: 3,
    result: {
        query: "tm.event = 'NewBlock'",
        data: {
            type: "tendermint/event/NewBlock",
            value: {result_finalize_block: {events: blockEvents, [key]: txResults}},
        },
    },
});

// true when the handler of the market signals a change for the frame
const blockChangesMarket = (frame: any, marketId: string): boolean => {
    const onChanged = vi.fn();
    newMarketBlockHandler(marketId, onChanged)(frame);

    return onChanged.mock.calls.length > 0;
};

const ORDER_TYPES = ["OrderSavedEvent", "OrderExecutedEvent", "OrderCanceledEvent", "OrderAmendedEvent", "OrderMessageRefundedEvent"];

describe("newMarketBlockHandler matching", () => {
    it("finds the tx events of a real mainnet v8.3.0 frame for each market", () => {
        expect(blockChangesMarket(newBlockV830, FMC_MARKET)).toBe(true);
        expect(blockChangesMarket(newBlockV830, IBC_MARKET)).toBe(true);
        expect(blockChangesMarket(newBlockV830, "ubze/uother")).toBe(false);
    });

    it.each(ORDER_TYPES)("matches a v8.3.0 %s of the market and not of another market", (type) => {
        const frame = v830Frame([{code: 0, events: [{type: "message", attributes: []}, orderEvent(type, IBC_MARKET)]}]);

        expect(blockChangesMarket(frame, IBC_MARKET)).toBe(true);
        expect(blockChangesMarket(frame, FMC_MARKET)).toBe(false);
    });

    it("matches market ids exactly, not as prefix or substring", () => {
        const frame = v830Frame([{code: 0, events: [orderEvent("OrderSavedEvent", FMC_MARKET)]}]);

        // "ufmc/ubze" is a suffix of the factory market id, "factory/..." a prefix of it
        expect(blockChangesMarket(frame, "ufmc/ubze")).toBe(false);
        expect(blockChangesMarket(frame, "factory/bze1p69yhn073fcz36dctksrf7ekdgjnuy47mel4sh/ufmc")).toBe(false);
        expect(blockChangesMarket(frame, `${FMC_MARKET}x`)).toBe(false);
        expect(blockChangesMarket(frame, FMC_MARKET)).toBe(true);
    });

    it("matches the v8.2.0 shape with block level events", () => {
        const frame = v830Frame([], "tx_results", [orderEvent("OrderExecutedEvent", IBC_MARKET)]);

        expect(blockChangesMarket(frame, IBC_MARKET)).toBe(true);
        expect(blockChangesMarket(frame, FMC_MARKET)).toBe(false);
    });

    it("ignores the events of failed txs", () => {
        const frame = v830Frame([
            {code: 5, events: [orderEvent("OrderSavedEvent", IBC_MARKET)]},
            {code: 0, events: [orderEvent("OrderSavedEvent", FMC_MARKET)]},
        ]);

        expect(blockChangesMarket(frame, IBC_MARKET)).toBe(false);
        expect(blockChangesMarket(frame, FMC_MARKET)).toBe(true);
    });

    it("counts the events of a tx result without a code field", () => {
        const frame = v830Frame([{events: [orderEvent("OrderSavedEvent", IBC_MARKET)]}]);

        expect(blockChangesMarket(frame, IBC_MARKET)).toBe(true);
    });

    it("reads txs_results as a fallback key", () => {
        const frame = v830Frame([{code: 0, events: [orderEvent("OrderCanceledEvent", IBC_MARKET)]}], "txs_results");

        expect(blockChangesMarket(frame, IBC_MARKET)).toBe(true);
    });

    it("accepts quoted and unquoted market ids", () => {
        const frame = v830Frame([{code: 0, events: [orderEvent("OrderSavedEvent", IBC_MARKET, false)]}]);

        expect(blockChangesMarket(frame, IBC_MARKET)).toBe(true);
    });

    it("ignores events that are not order events and frames without block results", () => {
        const notOrder = {type: "bze.tradebin.MarketCreatedEvent", attributes: [{key: "market_id", value: JSON.stringify(IBC_MARKET)}]};
        const frame = v830Frame([{code: 0, events: [notOrder]}]);

        expect(blockChangesMarket(frame, IBC_MARKET)).toBe(false);
        expect(blockChangesMarket({jsonrpc: "2.0", id: 3, result: {}}, IBC_MARKET)).toBe(false);
        expect(blockChangesMarket(undefined, IBC_MARKET)).toBe(false);
        expect(blockChangesMarket(newBlockV830, "")).toBe(false);
    });
});

describe("newMarketBlockHandler", () => {
    it("signals once for a block with many events of the market", () => {
        const onChanged = vi.fn();
        const events = Array.from({length: 15}, (_, i) => orderEvent(ORDER_TYPES[i % ORDER_TYPES.length], IBC_MARKET));
        const handle = newMarketBlockHandler(IBC_MARKET, onChanged);

        handle(v830Frame([{code: 0, events: events.slice(0, 7)}, {code: 0, events: events.slice(7)}]));

        expect(onChanged).toHaveBeenCalledTimes(1);
    });

    it("signals once per matching block and never for other markets", () => {
        const onChanged = vi.fn();
        const handle = newMarketBlockHandler(FMC_MARKET, onChanged);

        handle(newBlockV830);
        handle(v830Frame([{code: 0, events: [orderEvent("OrderSavedEvent", IBC_MARKET)]}]));
        handle(newBlockV830);

        expect(onChanged).toHaveBeenCalledTimes(2);
    });
});
