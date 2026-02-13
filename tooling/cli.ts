#!/usr/bin/env node
import { readFileSync } from "fs";
import { resolve } from "path";
import { evaluate } from "./evaluate";
import type { AgentEvent, PolicyRule } from "./types";

const args = process.argv.slice(2);
const packIndex = args.indexOf("--pack");
const eventIndex = args.indexOf("--event");

const packName = packIndex >= 0 ? args[packIndex + 1] : "default";
const eventPath = eventIndex >= 0 ? args[eventIndex + 1] : "examples/sample-event.json";

async function main() {
  try {
    const eventData = JSON.parse(readFileSync(resolve(eventPath), "utf-8")) as AgentEvent;
    
    // Load rules pack
    const rulesModule = await import(`../packs/${packName}/rules/index`);
    const rules: PolicyRule[] = rulesModule.default || rulesModule.rules || [];
    
    const result = evaluate(eventData, rules);
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("Error:", error instanceof Error ? error.message : String(error));
    process.exit(1);
  }
}

main();
