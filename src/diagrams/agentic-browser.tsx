import { Arrow, Box, Zone } from "./parts";

export default function AgenticBrowser() {
    return (
        <div className="space-y-4">
            <Zone title="The agent repeats this until the goal is reached">
                <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1.6fr] md:items-stretch">
                    <Box title="Look" tone="main">Read the page, or take a screenshot of it</Box>
                    <Arrow />
                    <Box title="Decide" tone="main">Choose the next action</Box>
                    <Arrow />
                    <div className="grid gap-3">
                        <Box title="Safe action" tone="good">Read, scroll, open a page: done right away</Box>
                        <Box title="Risky action" tone="wait">Pay, send, delete: stops and asks you first</Box>
                    </div>
                </div>
                <p className="mt-3 text-sm text-foreground/75">After each action it looks at the page again.</p>
            </Zone>
            <div className="grid gap-4 md:grid-cols-2">
                <Zone title="Two ways to act on a page">
                    <div className="grid gap-3 sm:grid-cols-2">
                        <Box title="By structure">Finds the button in the page itself</Box>
                        <Box title="By sight">Clicks on what it sees, for maps and canvas</Box>
                    </div>
                </Zone>
                <Zone title="You stay in control">
                    <div className="grid gap-3 sm:grid-cols-2">
                        <Box title="Watch live">See what the agent sees</Box>
                        <Box title="Take over">The agent waits while you drive</Box>
                    </div>
                </Zone>
            </div>
            <Zone title="One agent, four ways to use it">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <Box title="Python SDK">In your own code</Box>
                    <Box title="Agent tool">Inside another agent</Box>
                    <Box title="MCP server">In Claude Desktop or Cursor</Box>
                    <Box title="Self-hosted">With its own chat screen</Box>
                </div>
            </Zone>
        </div>
    );
}
