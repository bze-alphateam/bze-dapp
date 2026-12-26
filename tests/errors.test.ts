import {describe, expect, it} from "vitest";
import {prettyError} from "../utils/Errors";

describe("prettyError", () => {
    it("keeps the min stake message working with the sdk prefix", () => {
        expect(prettyError("failed to execute message; message index: 0: amount is smaller than staking reward min stake"))
            .toBe("Amount is smaller than minimum required stake");
    });

    it.each([
        ["failed to execute message; message index: 0: transfer exceeds quota: 12", "limit"],
        ["denom ibc/ABC is blacklisted: tx rejected", "stopped"],
        ["circuit breaker disables execution of this message: /bze.x.MsgY", "paused"],
        ["rpc error: minting is disabled for this denom", "Minting is turned off"],
        ["order not found: 12", "no longer exists"],
        ["0ubze is smaller than 5ubze: insufficient funds", "enough balance"],
    ])("maps %s", (raw, expected) => {
        expect(prettyError(raw)).toContain(expected);
    });

    const NAME_RULE = "The name must start with a letter, be 3 to 44 characters long and use only letters, digits, `:`, `.` and `-`.";

    it.each([
        "failed to execute message; message index: 0: my_token: invalid subdenom",
        "failed to execute message; message index: 0: subdenom too long, max length is 44 bytes",
    ])("explains the token name rule for %s", (raw) => {
        expect(prettyError(raw)).toBe(NAME_RULE);
    });

    it("explains an existing denom", () => {
        expect(prettyError("failed to execute message; message index: 0: attempting to create a denom that already exists (has bank metadata)"))
            .toBe("A token with this name already exists in your wallet's tokens. Choose another name.");
    });

    it("says the list was refreshed when the order is gone", () => {
        expect(prettyError("failed to execute message; message index: 0: order not found"))
            .toBe("This order no longer exists. It was filled, cancelled or merged into a newer order at the same price. The list has been refreshed.");
    });

    it("returns unknown errors untouched and undefined for empty", () => {
        expect(prettyError("something else")).toBe("something else");
        expect(prettyError("subdenom looks fine")).toBe("subdenom looks fine");
        expect(prettyError(undefined)).toBeUndefined();
    });
});
