import { Arrow, Box, Zone } from "./parts";

export default function DxpAi() {
    return (
        <div className="space-y-2">
            <Zone title="Path 1: words go through the AI model">
                <div className="grid md:grid-cols-[1fr_auto_1.3fr_auto_1fr] md:items-stretch">
                    <Box title="Customer writes">&quot;Pay my electricity bill&quot;</Box>
                    <Arrow />
                    <Box title="AI model" tone="main">Understands, picks the journey and writes every reply</Box>
                    <Arrow label="values only" />
                    <Box title="Engine">Checks each value</Box>
                </div>
            </Zone>
            <Zone title="Path 2: approvals and secrets go around it">
                <div className="grid md:grid-cols-[1fr_auto_1.3fr_auto_1fr] md:items-stretch">
                    <Box title="Customer presses" tone="wait">Confirm, a code, or the secure card form</Box>
                    <Arrow />
                    <div className="flex items-center justify-center rounded-xl border border-dashed border-white/25 px-4 py-3 text-center text-sm text-foreground/75">
                        The AI model never approves, and never sees card numbers or codes
                    </div>
                    <Arrow label="direct" />
                    <Box title="Engine">Matches it to the exact request on screen</Box>
                </div>
            </Zone>
            <Arrow down label="only when both paths agree" />
            <div className="grid md:grid-cols-[1.3fr_auto_1fr_auto_1.3fr] md:items-stretch">
                <Box title="Engine sends the change" tone="main">With a key saved first, so it can&apos;t happen twice</Box>
                <Arrow />
                <Box title="The bank" tone="good">Makes the payment</Box>
                <Arrow />
                <Box title="No answer?">The engine looks up what happened before doing anything else</Box>
            </div>
        </div>
    );
}
