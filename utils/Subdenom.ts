// The token factory subdenom rule of chain v8.3.0: the SDK denom rule (starts with a letter,
// 3+ characters of letters, digits, "/", ":", ".", "_", "-"), minus "/" and "_" which the
// token factory refuses, and at most 44 characters (the chain's "subdenom too long" limit).
const SUBDENOM_REGEX = /^[a-zA-Z][a-zA-Z0-9:.-]{2,43}$/;

export const SUBDENOM_RULE_TEXT = 'The name must start with a letter, be 3 to 44 characters long and use only letters, digits, ":", "." and "-".';

export const isValidSubdenom = (subdenom: string | undefined | null): boolean =>
    typeof subdenom === "string" && SUBDENOM_REGEX.test(subdenom);
