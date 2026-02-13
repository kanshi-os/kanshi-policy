import type { PolicyRule } from "../../types";

const highRiskDenyRule: PolicyRule = {
  id: "high-risk-deny",
  description: "Deny any action with risk score above 60",
  action: "deny",
  riskScore: 100,
  condition: {
    riskScore: { gte: 60 }
  }
};

export default highRiskDenyRule;
