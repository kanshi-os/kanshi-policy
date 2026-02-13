export interface AgentEvent {
    id: string;
    action: string;
    actor?: string;
    timestamp: string;
    riskScore?: number;
    metadata?: Record<string, unknown>;
}
export interface PolicyRule {
    id: string;
    description: string;
    condition: Record<string, unknown>;
    action: "allow" | "warn" | "deny";
    riskScore?: number;
}
export interface PolicyResult {
    decision: "allow" | "warn" | "deny";
    riskScore: number;
    matchedRules: string[];
    explanation: string;
}
//# sourceMappingURL=types.d.ts.map