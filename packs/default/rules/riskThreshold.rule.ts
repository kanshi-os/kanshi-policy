import type { PolicyRule } from "../../types";

const riskThresholdRule: PolicyRule = {
  id: "risk-threshold",
  description: "Deny if risk score exceeds threshold",
  action: "deny",
  riskScore: 80,
  condition: {
    riskScore: { gte: 80 }
  }
};

export default riskThresholdRule;
