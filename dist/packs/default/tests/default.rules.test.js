import { describe, it, expect } from "vitest";
import { evaluate } from "../../tooling/evaluate";
import rules from "../default/rules/index";
describe("Default Pack Rules", () => {
    it("should deny when risk score >= 80", () => {
        const event = {
            id: "event-high-risk",
            action: "deploy",
            timestamp: new Date().toISOString(),
            riskScore: 85
        };
        const result = evaluate(event, rules);
        expect(result.decision).toBe("deny");
        expect(result.matchedRules).toContain("risk-threshold");
    });
    it("should warn on high-value transfer", () => {
        const event = {
            id: "event-transfer",
            action: "transfer",
            timestamp: new Date().toISOString(),
            riskScore: 30,
            metadata: { amount: 150000 }
        };
        const result = evaluate(event, rules);
        expect(result.decision).toBe("warn");
        expect(result.matchedRules).toContain("forbidden-transfer-high-amount");
    });
    it("should allow low-risk normal actions", () => {
        const event = {
            id: "event-safe",
            action: "read",
            timestamp: new Date().toISOString(),
            riskScore: 10
        };
        const result = evaluate(event, rules);
        expect(result.decision).toBe("allow");
        expect(result.matchedRules.length).toBe(0);
    });
    it("should prioritize deny over warn", () => {
        const event = {
            id: "event-both",
            action: "transfer",
            timestamp: new Date().toISOString(),
            riskScore: 85,
            metadata: { amount: 150000 }
        };
        const result = evaluate(event, rules);
        expect(result.decision).toBe("deny");
    });
});
//# sourceMappingURL=default.rules.test.js.map