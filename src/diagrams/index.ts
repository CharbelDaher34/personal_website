import { ComponentType } from "react";
import AiBankingSuite from "./ai-banking-suite";
import BusinessFlowBuilder from "./business-flow-builder";
import DxpAi from "./dxp-ai";
import LiveGamePlatform from "./live-game-platform";
import ShoppingAgent from "./shopping-agent";

/** Hand-made diagrams, by project slug. */
export const diagrams: Record<string, ComponentType> = {
    "ai-banking-suite": AiBankingSuite,
    "business-flow-builder": BusinessFlowBuilder,
    "dxp-ai": DxpAi,
    "live-game-platform": LiveGamePlatform,
    "shopping-agent": ShoppingAgent,
};
