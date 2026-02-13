"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const forbiddenActionRule = {
    id: "forbidden-transfer-high-amount",
    description: "Warn if transfer action with amount exceeding threshold",
    action: "warn",
    riskScore: 60,
    condition: {
        action: "transfer",
        metadata: { amount: { gt: 100000 } }
    }
};
exports.default = forbiddenActionRule;
//# sourceMappingURL=forbiddenAction.rule.js.map