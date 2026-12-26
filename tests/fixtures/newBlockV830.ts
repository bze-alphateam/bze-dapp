// Trimmed copy of a real mainnet (chain v8.3.0) WebSocket NewBlock frame, query tm.event = 'NewBlock'.
// Block data and most events dropped; the event shapes are untouched.
export const newBlockV830 = {
    "jsonrpc": "2.0",
    "id": 3,
    "result": {
        "query": "tm.event = 'NewBlock'",
        "data": {
            "type": "tendermint/event/NewBlock",
            "value": {
                "result_finalize_block": {
                    "events": [
                        {
                            "type": "coin_received",
                            "attributes": [
                                {
                                    "key": "receiver",
                                    "value": "bze1m3h30wlvsf8llruxtpukdvsy0km2kum844tn4h",
                                    "index": true
                                },
                                {
                                    "key": "amount",
                                    "value": "2568366ubze",
                                    "index": true
                                },
                                {
                                    "key": "mode",
                                    "value": "BeginBlock",
                                    "index": true
                                }
                            ]
                        }
                    ],
                    "tx_results": [
                        {
                            "code": 0,
                            "log": "",
                            "events": [
                                {
                                    "type": "message",
                                    "attributes": [
                                        {
                                            "key": "sender",
                                            "value": "bze15mxpdc37u5qcrkkelg2yuf3jn5pvh466k5eglm",
                                            "index": true
                                        }
                                    ]
                                },
                                {
                                    "type": "bze.tradebin.OrderCanceledEvent",
                                    "attributes": [
                                        {
                                            "key": "amount",
                                            "value": "\"59376000000\"",
                                            "index": true
                                        },
                                        {
                                            "key": "id",
                                            "value": "\"000000000000000007506603\"",
                                            "index": true
                                        },
                                        {
                                            "key": "market_id",
                                            "value": "\"factory/bze1p69yhn073fcz36dctksrf7ekdgjnuy47mel4sh/ufmc/ubze\"",
                                            "index": true
                                        },
                                        {
                                            "key": "order_id",
                                            "value": "\"000000000000000007506603\"",
                                            "index": true
                                        },
                                        {
                                            "key": "order_type",
                                            "value": "\"buy\"",
                                            "index": true
                                        },
                                        {
                                            "key": "owner",
                                            "value": "\"bze15mxpdc37u5qcrkkelg2yuf3jn5pvh466k5eglm\"",
                                            "index": true
                                        },
                                        {
                                            "key": "price",
                                            "value": "\"0.038743\"",
                                            "index": true
                                        },
                                        {
                                            "key": "msg_index",
                                            "value": "0",
                                            "index": true
                                        }
                                    ]
                                },
                                {
                                    "type": "bze.tradebin.OrderCanceledEvent",
                                    "attributes": [
                                        {
                                            "key": "amount",
                                            "value": "\"55493000000\"",
                                            "index": true
                                        },
                                        {
                                            "key": "id",
                                            "value": "\"000000000000000007506605\"",
                                            "index": true
                                        },
                                        {
                                            "key": "market_id",
                                            "value": "\"factory/bze1p69yhn073fcz36dctksrf7ekdgjnuy47mel4sh/ufmc/ubze\"",
                                            "index": true
                                        },
                                        {
                                            "key": "order_id",
                                            "value": "\"000000000000000007506605\"",
                                            "index": true
                                        },
                                        {
                                            "key": "order_type",
                                            "value": "\"buy\"",
                                            "index": true
                                        },
                                        {
                                            "key": "owner",
                                            "value": "\"bze15mxpdc37u5qcrkkelg2yuf3jn5pvh466k5eglm\"",
                                            "index": true
                                        },
                                        {
                                            "key": "price",
                                            "value": "\"0.037968\"",
                                            "index": true
                                        },
                                        {
                                            "key": "msg_index",
                                            "value": "1",
                                            "index": true
                                        }
                                    ]
                                },
                                {
                                    "type": "bze.tradebin.OrderCanceledEvent",
                                    "attributes": [
                                        {
                                            "key": "amount",
                                            "value": "\"53680000000\"",
                                            "index": true
                                        },
                                        {
                                            "key": "id",
                                            "value": "\"000000000000000007506607\"",
                                            "index": true
                                        },
                                        {
                                            "key": "market_id",
                                            "value": "\"factory/bze1p69yhn073fcz36dctksrf7ekdgjnuy47mel4sh/ufmc/ubze\"",
                                            "index": true
                                        },
                                        {
                                            "key": "order_id",
                                            "value": "\"000000000000000007506607\"",
                                            "index": true
                                        },
                                        {
                                            "key": "order_type",
                                            "value": "\"buy\"",
                                            "index": true
                                        },
                                        {
                                            "key": "owner",
                                            "value": "\"bze15mxpdc37u5qcrkkelg2yuf3jn5pvh466k5eglm\"",
                                            "index": true
                                        },
                                        {
                                            "key": "price",
                                            "value": "\"0.037193\"",
                                            "index": true
                                        },
                                        {
                                            "key": "msg_index",
                                            "value": "2",
                                            "index": true
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "code": 0,
                            "log": "",
                            "events": [
                                {
                                    "type": "message",
                                    "attributes": [
                                        {
                                            "key": "sender",
                                            "value": "bze10kw8lpqd9emyxn94gkm038t4jj90ark4x8ls0d",
                                            "index": true
                                        }
                                    ]
                                },
                                {
                                    "type": "bze.tradebin.OrderCanceledEvent",
                                    "attributes": [
                                        {
                                            "key": "amount",
                                            "value": "\"551805\"",
                                            "index": true
                                        },
                                        {
                                            "key": "id",
                                            "value": "\"000000000000000007506601\"",
                                            "index": true
                                        },
                                        {
                                            "key": "market_id",
                                            "value": "\"ibc/ED07A3391A112B175915CD8FAF43A2DA8E4790EDE12566649D0C2F97716B8518/ubze\"",
                                            "index": true
                                        },
                                        {
                                            "key": "order_id",
                                            "value": "\"000000000000000007506601\"",
                                            "index": true
                                        },
                                        {
                                            "key": "order_type",
                                            "value": "\"buy\"",
                                            "index": true
                                        },
                                        {
                                            "key": "owner",
                                            "value": "\"bze10kw8lpqd9emyxn94gkm038t4jj90ark4x8ls0d\"",
                                            "index": true
                                        },
                                        {
                                            "key": "price",
                                            "value": "\"3\"",
                                            "index": true
                                        },
                                        {
                                            "key": "msg_index",
                                            "value": "0",
                                            "index": true
                                        }
                                    ]
                                },
                                {
                                    "type": "bze.tradebin.OrderCanceledEvent",
                                    "attributes": [
                                        {
                                            "key": "amount",
                                            "value": "\"220836\"",
                                            "index": true
                                        },
                                        {
                                            "key": "id",
                                            "value": "\"000000000000000007506600\"",
                                            "index": true
                                        },
                                        {
                                            "key": "market_id",
                                            "value": "\"ibc/ED07A3391A112B175915CD8FAF43A2DA8E4790EDE12566649D0C2F97716B8518/ubze\"",
                                            "index": true
                                        },
                                        {
                                            "key": "order_id",
                                            "value": "\"000000000000000007506600\"",
                                            "index": true
                                        },
                                        {
                                            "key": "order_type",
                                            "value": "\"buy\"",
                                            "index": true
                                        },
                                        {
                                            "key": "owner",
                                            "value": "\"bze10kw8lpqd9emyxn94gkm038t4jj90ark4x8ls0d\"",
                                            "index": true
                                        },
                                        {
                                            "key": "price",
                                            "value": "\"6\"",
                                            "index": true
                                        },
                                        {
                                            "key": "msg_index",
                                            "value": "1",
                                            "index": true
                                        }
                                    ]
                                },
                                {
                                    "type": "bze.tradebin.OrderCanceledEvent",
                                    "attributes": [
                                        {
                                            "key": "amount",
                                            "value": "\"802373\"",
                                            "index": true
                                        },
                                        {
                                            "key": "id",
                                            "value": "\"000000000000000007506599\"",
                                            "index": true
                                        },
                                        {
                                            "key": "market_id",
                                            "value": "\"ibc/ED07A3391A112B175915CD8FAF43A2DA8E4790EDE12566649D0C2F97716B8518/ubze\"",
                                            "index": true
                                        },
                                        {
                                            "key": "order_id",
                                            "value": "\"000000000000000007506599\"",
                                            "index": true
                                        },
                                        {
                                            "key": "order_type",
                                            "value": "\"buy\"",
                                            "index": true
                                        },
                                        {
                                            "key": "owner",
                                            "value": "\"bze10kw8lpqd9emyxn94gkm038t4jj90ark4x8ls0d\"",
                                            "index": true
                                        },
                                        {
                                            "key": "price",
                                            "value": "\"9\"",
                                            "index": true
                                        },
                                        {
                                            "key": "msg_index",
                                            "value": "2",
                                            "index": true
                                        }
                                    ]
                                }
                            ]
                        }
                    ]
                }
            }
        }
    }
};
