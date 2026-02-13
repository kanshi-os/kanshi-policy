import { describe, it, expect } from "vitest";
import { evaluate } from "../../../tooling/evaluate";
import rules from "../rules/index";
import type { AgentEvent } from "../../types";

describe("Strict Pack Rules", () => {
  it("should deny when risk score >= 60", () => {
    const event: AgentEvent = {
      id: "event-medium-risk",
      action: "deploy",
      timestamp: new Date().toISOString(),
      riskScore: 65
    };
    
    const result = evaluate(event, rules);
    expect(result.decision).toBe("deny");
    expect(result.matchedRules).toContain("high-risk-deny");
  });

  it("should allow only low-risk events (< 60)", () => {
    const event: AgentEvent = {
      id: "event-low-risk",
      action: "read",
      timestamp: new Date().toISOString(),
      riskScore: 45
    };
    
    const result = evaluate(event, rules);
    expect(result.decision).toBe("allow");
    expect(result.matchedRules.length).toBe(0);
  });

  it("should deny at exact threshold", () => {
    const event: AgentEvent = {
      id: "event-threshold",
      action: "modify",
      timestamp: new Date().toISOString(),
      riskScore: 60
    };
    
    const result = evaluate(event, rules);
    expect(result.decision).toBe("deny");
  });
});
