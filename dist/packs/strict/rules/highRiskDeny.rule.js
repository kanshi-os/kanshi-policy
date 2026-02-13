"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const highRiskDenyRule = {
    id: "high-risk-deny",
    description: "Deny any action with risk score above 60",
    action: "deny",
    riskScore: 100,
    condition: {
        riskScore: { gte: 60 }
    }
};
exports.default = highRiskDenyRule;
//# sourceMappingURL=highRiskDeny.rule.js.map