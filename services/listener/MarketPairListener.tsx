import {MarketListener} from "./MarketListener";
import TmWebSocket from "./WebSocket";

// composition root: the trade page's listener on the shared CometBFT socket
const MarketPairListener = new MarketListener(TmWebSocket);

export default MarketPairListener;
