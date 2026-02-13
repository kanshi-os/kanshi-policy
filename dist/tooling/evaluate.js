"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.evaluate = evaluate;
function evaluateCondition(event, condition) {
    for (const [key, value] of Object.entries(condition)) {
        if (key === "riskScore" && typeof value === "object" && value !== null) {
            const operators = value;
            const eventScore = event.riskScore ?? 0;
            if (operators.gte !== undefined && eventScore < operators.gte)
                return false;
            if (operators.gt !== undefined && eventScore <= operators.gt)
                return false;
            if (operators.lte !== undefined && eventScore > operators.lte)
                return false;
            if (operators.lt !== undefined && eventScore >= operators.lt)
                return false;
        }
        else if (key === "action") {
            if (event.action !== value)
                return false;
        }
        else if (key === "metadata" && typeof value === "object" && value !== null) {
            const metadataConditions = value;
            for (const [metaKey, metaValue] of Object.entries(metadataConditions)) {
                const eventMeta = event.metadata?.[metaKey];
                if (typeof metaValue === "object" && metaValue !== null) {
                    const operators = metaValue;
                    const metaNum = typeof eventMeta === "number" ? eventMeta : 0;
                    if (operators.gt !== undefined && metaNum <= operators.gt)
                        return false;
                    if (operators.gte !== undefined && metaNum < operators.gte)
                        return false;
                    if (operators.lt !== undefined && metaNum >= operators.lt)
                        return false;
                    if (operators.lte !== undefined && metaNum > operators.lte)
                        return false;
                }
                else if (eventMeta !== metaValue) {
                    return false;
                }
            }
        }
    }
    return true;
}
function evaluate(event, rules) {
    const matchedRules = [];
    let maxRiskScore = event.riskScore ?? 0;
    let decision = "allow";
    for (const rule of rules) {
        if (evaluateCondition(event, rule.condition)) {
            matchedRules.push(rule.id);
            if (rule.riskScore !== undefined) {
                maxRiskScore = Math.max(maxRiskScore, rule.riskScore);
            }
            if (rule.action === "deny") {
                decision = "deny";
            }
            else if (rule.action === "warn" && decision !== "deny") {
                decision = "warn";
            }
        }
    }
    return {
        decision,
        riskScore: maxRiskScore,
        matchedRules,
        explanation: matchedRules.length > 0
            ? `Matched ${matchedRules.length} rule(s): ${matchedRules.join(", ")}`
            : "No rules matched. Default allow."
    };
}
//# sourceMappingURL=evaluate.js.map