import { Arrow, Box, Zone } from "./parts";

export default function WhatsappAgent() {
    return (
        <div className="space-y-4">
            <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1.2fr] md:items-stretch">
                <Box title="WhatsApp message" tone="good">&quot;Draw a mountain at sunset&quot;</Box>
                <Arrow label="webhook" />
                <Box title="Who is this?">Finds the user, their past messages and their plan</Box>
                <Arrow />
                <Box title="AI agent" tone="main">Answers, or uses a tool the plan allows</Box>
            </div>
            <Zone title="The plan decides which tools the agent can see">
                <div className="grid gap-3 sm:grid-cols-3">
                    <Box title="Free" className="sm:self-end">Basic tools</Box>
                    <Box title="Plus" className="sm:self-end sm:py-6">More tools</Box>
                    <Box title="Pro" tone="main" className="sm:self-end sm:py-9">All tools</Box>
                </div>
                <p className="mt-3 text-sm text-foreground/75">Admins choose which plan each tool needs.</p>
            </Zone>
            <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
                <Box title="Tools">Create an image, edit an image, calculate</Box>
                <Arrow label="result" />
                <Box title="Reply" tone="good">Sent back in the same chat</Box>
                <Arrow label="saved" />
                <Box title="Conversation history">So the next message makes sense</Box>
            </div>
        </div>
    );
}
