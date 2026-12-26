// Reads order book events out of a CometBFT NewBlock WebSocket frame.
//
// Since chain v8.3.0 the tradebin events are emitted by the transactions, so they sit in
// result_finalize_block.tx_results[*].events. Chain v8.2.0 emitted them at block level
// (result_finalize_block.events). Both places are read, so one rule covers both chains.

export const ORDER_EVENT_PREFIX = "bze.tradebin.Order";

export interface BlockEvent {
    type: string;
    attributes?: ReadonlyArray<{ key: string; value?: string | null }>;
}

interface TxResult {
    code?: number;
    events?: ReadonlyArray<BlockEvent>;
}

// Typed events carry JSON values, so strings come wrapped in quotes.
const unquote = (value: string | null | undefined): string => (value ?? "").replace(/^"(.*)"$/, "$1");

const attributeValue = (event: BlockEvent, key: string): string | undefined => {
    const attr = (event.attributes ?? []).find((a) => a.key === key);

    return attr === undefined ? undefined : unquote(attr.value);
};

// All events of the block: block level ones plus the ones of every successful transaction.
const blockEvents = (wsData: any): BlockEvent[] => {
    const finalize = wsData?.result?.data?.value?.result_finalize_block;
    if (!finalize) {
        return [];
    }

    const events: BlockEvent[] = Array.isArray(finalize.events) ? [...finalize.events] : [];
    const txResults: TxResult[] = Array.isArray(finalize.tx_results)
        ? finalize.tx_results
        : (Array.isArray(finalize.txs_results) ? finalize.txs_results : []);

    for (const txResult of txResults) {
        // a failed tx changed nothing in the order book
        if (txResult?.code !== undefined && txResult.code !== 0) {
            continue;
        }

        if (Array.isArray(txResult?.events)) {
            events.push(...txResult.events);
        }
    }

    return events;
};

// The order events of the given market found in a NewBlock frame.
export const getMarketOrderEvents = (wsData: any, marketId: string): BlockEvent[] => {
    if (!marketId) {
        return [];
    }

    return blockEvents(wsData).filter((event) =>
        typeof event?.type === "string" &&
        event.type.startsWith(ORDER_EVENT_PREFIX) &&
        attributeValue(event, "market_id") === marketId
    );
};

export const blockChangesMarket = (wsData: any, marketId: string): boolean =>
    getMarketOrderEvents(wsData, marketId).length > 0;

// Builds a NewBlock frame handler that calls onMarketChanged once for every block
// holding at least one order event of the market, however many events it holds.
export const newMarketBlockHandler = (marketId: string, onMarketChanged: () => void) => (wsData: any): void => {
    if (blockChangesMarket(wsData, marketId)) {
        onMarketChanged();
    }
};
