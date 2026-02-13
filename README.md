# kanshi-policy

Policy packs and evaluation rules for the Kanshi control plane.

Deterministic rule engine for evaluating agent events against security and compliance policies.

## Overview

Policy packs enable fine-grained control over agent behavior in the Kanshi control plane. Rules evaluate events and produce decisions with associated risk scoring.

### Core Concepts

**Policy Packs**: Collections of rules grouped by strictness level (`default`, `strict`, etc.). Each pack contains rules and test suites.

**Rules**: Individual policy constraints that evaluate event conditions. Rule format:
```typescript
interface PolicyRule {
  id: string;                      // Unique identifier
  description: string;             // Human-readable description
  condition: object;               // Evaluation condition
  action: "allow" | "warn" | "deny"; // Policy decision
  riskScore?: number;              // Risk assessment (0-100)
}
```

**Decisions**: Rules produce deterministic decisions:
- `allow`: Event permitted unconditionally
- `warn`: Event permitted with system alert
- `deny`: Event blocked

Risk scores aggregate across matched rules. Decisions prioritize: `deny` > `warn` > `allow`.

### Condition Format

Conditions support:
- `riskScore`: Numeric comparisons (`gte`, `gt`, `lte`, `lt`)
- `action`: String matching
- `metadata`: Nested field comparisons with operators

Example:
```json
{
  "action": "transfer",
  "riskScore": { "gte": 50 },
  "metadata": { "amount": { "gt": 100000 } }
}
```

## Quick Start

### Install

```bash
pnpm install
```

### Test

```bash
pnpm test
```

All tests must pass without runtime external dependencies.

### Build

```bash
pnpm build
```

Outputs compiled JavaScript to `dist/`.

## Usage

### Programmatic

```typescript
import { evaluate } from "@kanshi-os/policy";
import rules from "@kanshi-os/policy/packs/default/rules";

const event = {
  id: "evt-001",
  action: "transfer",
  timestamp: new Date().toISOString(),
  riskScore: 45,
  metadata: { amount: 50000 }
};

const result = evaluate(event, rules);
console.log(result.decision); // "warn" or "allow" or "deny"
```

### CLI

```bash
node dist/tooling/cli.js --pack default --event examples/sample-event.json
```

Output:
```json
{
  "decision": "warn",
  "riskScore": 60,
  "matchedRules": ["forbidden-transfer-high-amount"],
  "explanation": "Matched 1 rule(s): forbidden-transfer-high-amount"
}
```

### Evaluation Logic

The evaluator applies all matching rules in sequence:
1. For each rule, evaluate its condition against the event
2. If condition matches, record the rule ID and update risk score
3. Prioritize decision: deny > warn > allow
4. Return aggregated result with explanation

## Policy Pack Structure

### Default Pack (`packs/default`)

General-purpose rules for standard security posture:
- **risk-threshold**: Deny if risk score ≥ 80
- **forbidden-transfer-high-amount**: Warn if transfer action with amount > 100000

### Strict Pack (`packs/strict`)

High-security policies:
- **high-risk-deny**: Deny any action with risk score ≥ 60

## Creating a New Pack

1. Create directory: `packs/mypack/rules/` and `packs/mypack/tests/`
2. Implement rules:
   ```typescript
   // packs/mypack/rules/myRule.rule.ts
   import { PolicyRule } from "../../tooling/types";
   
   const myRule: PolicyRule = {
     id: "my-custom-rule",
     description: "Description of rule behavior",
     action: "warn",
     riskScore: 50,
     condition: { /* your condition */ }
   };
   
   export default myRule;
   ```

3. Export from index:
   ```typescript
   // packs/mypack/rules/index.ts
   import myRule from "./myRule.rule";
   export default [myRule];
   ```

4. Test:
   ```typescript
   // packs/mypack/tests/mypack.rules.test.ts
   import { describe, it, expect } from "vitest";
   import { evaluate } from "../../tooling/evaluate";
   import rules from "../mypack/rules/index";
   
   describe("MyPack Rules", () => {
     it("should produce expected decision", () => {
       const event = { /* test event */ };
       const result = evaluate(event, rules);
       expect(result.decision).toBe("warn");
     });
   });
   ```

5. Run tests: `pnpm test`

## Schema

Policy, event, and result structures validate against JSON schemas in `schema/`:
- `policy.schema.json`: PolicyRule validation
- `event.schema.json`: AgentEvent validation
- `result.schema.json`: PolicyResult validation

## Examples

See `examples/` for sample event and policy configurations.

## Architecture

- `tooling/evaluate.ts`: Core evaluation engine
- `tooling/cli.ts`: Command-line interface
- `tooling/types.ts`: Type definitions
- `packs/*/rules/`: Rule implementations
- `packs/*/tests/`: Test suites

No external runtime dependencies. TypeScript compilation produces standalone JavaScript.

## License

MIT