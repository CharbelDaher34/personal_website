import { Arrow, Box } from "./parts";

export default function Jarvis() {
    return (
        <div>
            <div className="grid md:grid-cols-[1fr_auto_1fr] md:items-stretch">
                <Box title="You speak">&quot;Check my email and find the latest Python version&quot;</Box>
                <Arrow label="Whisper" />
                <Box title="Text">Your words, written down</Box>
            </div>
            <Arrow down />
            <Box title="Language model picks the tools" tone="main" className="text-center">This request needs two of them</Box>
            <Arrow down label="they run at the same time" />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Box title="Gmail" tone="good">Picked</Box>
                <Box title="Web agent" tone="good">Picked: opens the site and looks at it</Box>
                <Box title="Search" className="opacity-60">Not needed</Box>
                <Box title="Calculator, clock" className="opacity-60">Not needed</Box>
            </div>
            <Arrow down label="results come back together" />
            <div className="grid md:grid-cols-[1fr_auto_1fr] md:items-stretch">
                <Box title="One answer" tone="main">A second model call merges the results</Box>
                <Arrow label="voice" />
                <Box title="Jarvis replies out loud" />
            </div>
        </div>
    );
}
