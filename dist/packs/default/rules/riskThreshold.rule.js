"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const riskThresholdRule = {
    id: "risk-threshold",
    description: "Deny if risk score exceeds threshold",
    action: "deny",
    riskScore: 80,
    condition: {
        riskScore: { gte: 80 }
    }
};
exports.default = riskThresholdRule;
//# sourceMappingURL=riskThreshold.rule.js.map