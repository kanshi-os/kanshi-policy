"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const riskThreshold_rule_1 = __importDefault(require("./riskThreshold.rule"));
const forbiddenAction_rule_1 = __importDefault(require("./forbiddenAction.rule"));
exports.default = [riskThreshold_rule_1.default, forbiddenAction_rule_1.default];
//# sourceMappingURL=index.js.map