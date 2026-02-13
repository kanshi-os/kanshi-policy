import type { PolicyRule } from "../../types";

const forbiddenActionRule: PolicyRule = {
  id: "forbidden-transfer-high-amount",
  description: "Warn if transfer action with amount exceeding threshold",
  action: "warn",
  riskScore: 60,
  condition: {
    action: "transfer",
    metadata: { amount: { gt: 100000 } }
  }
};

export default forbiddenActionRule;
