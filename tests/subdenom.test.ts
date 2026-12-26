import {describe, expect, it} from "vitest";
import {isValidSubdenom} from "../utils/Subdenom";

describe("isValidSubdenom", () => {
    it.each(["abc", "Token-1", "a.b:c", "a" + "b".repeat(43)])("accepts %s", (name) => {
        expect(isValidSubdenom(name)).toBe(true);
    });

    it.each([
        "ab",
        "2mars",
        "1000000000",
        "my_token",
        "a/b",
        "a" + "b".repeat(44),
        "",
        "tokén",
        "tok en",
    ])("refuses %s", (name) => {
        expect(isValidSubdenom(name)).toBe(false);
    });

    it("refuses missing values", () => {
        expect(isValidSubdenom(undefined)).toBe(false);
        expect(isValidSubdenom(null)).toBe(false);
    });
});
