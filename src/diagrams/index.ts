import { ComponentType } from "react";
import AgenticBrowser from "./agentic-browser";
import AiBankingSuite from "./ai-banking-suite";
import Anip from "./anip";
import BusinessFlowBuilder from "./business-flow-builder";
import DxpAi from "./dxp-ai";
import Jarvis from "./jarvis";
import LiveGamePlatform from "./live-game-platform";
import ModularTrainingFramework from "./modular-training-framework";
import Mossgrid from "./mossgrid";
import OpenSourceLakehouse from "./open-source-lakehouse";
import PersonalWebsite from "./personal-website";
import ShoppingAgent from "./shopping-agent";
import StructuredQueryBuilder from "./structured-db-agnostic-query-builder";
import WhatsappAgent from "./whatsapp-agent";

/** Hand-made diagrams, by project slug. */
export const diagrams: Record<string, ComponentType> = {
    "agentic-browser": AgenticBrowser,
    "ai-banking-suite": AiBankingSuite,
    "anip": Anip,
    "business-flow-builder": BusinessFlowBuilder,
    "dxp-ai": DxpAi,
    "jarvis": Jarvis,
    "live-game-platform": LiveGamePlatform,
    "modular-training-framework": ModularTrainingFramework,
    "mossgrid": Mossgrid,
    "open-source-lakehouse": OpenSourceLakehouse,
    "personal-website": PersonalWebsite,
    "shopping-agent": ShoppingAgent,
    "structured-db-agnostic-query-builder": StructuredQueryBuilder,
    "whatsapp-agent": WhatsappAgent,
};
