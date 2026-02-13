import { describe, it, expect } from "vitest";
import { evaluate } from "../../../tooling/evaluate";
import rules from "../rules/index";
import type { AgentEvent } from "../../types";

describe("Default Pack Rules", () => {
  it("should deny when risk score >= 80", () => {
    const event: AgentEvent = {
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
    const event: AgentEvent = {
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
    const event: AgentEvent = {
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
    const event: AgentEvent = {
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
