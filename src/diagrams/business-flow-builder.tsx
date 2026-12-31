import { Arrow, Box, Zone } from "./parts";

export default function BusinessFlowBuilder() {
    return (
        <div className="space-y-2">
            <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
                <Box title="Build">Staff connect steps on a visual canvas</Box>
                <Arrow />
                <Box title="Check" tone="main">The compiler tests types, paths and endings</Box>
                <Arrow />
                <Box title="Publish">A locked version that never changes</Box>
            </div>
            <Arrow down label="a customer starts it in the client's app" />

            <Zone title="One run, from start to finish">
                <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1.5fr] md:items-center">
                    <Box title="Upload ID" tone="wait">Pauses until the photo arrives</Box>
                    <Arrow />
                    <Box title="Read it">A background worker runs the AI</Box>
                    <Arrow />
                    <Box title="Check it" tone="main">Choose the path</Box>
                    <Arrow />
                    <div className="grid gap-3">
                        <div className="grid grid-cols-[4.5rem_1fr] items-center gap-3">
                            <span className="text-sm text-foreground/75">All good</span>
                            <Box title="Approved" tone="good" />
                        </div>
                        <div className="grid grid-cols-[4.5rem_1fr] items-center gap-3">
                            <span className="text-sm text-foreground/75">Not sure</span>
                            <Box title="Staff decide" tone="wait">Pauses, then follows their choice</Box>
                        </div>
                    </div>
                </div>
                <div className="mt-4 rounded-xl border border-primary bg-primary/35 px-4 py-3">
                    <p className="font-semibold">PostgreSQL remembers every step</p>
                    <p className="mt-1 text-sm text-foreground/75">Answers, where the run stopped, and who decided what. After a refresh or a restart, the run continues from here.</p>
                </div>
            </Zone>

            <p className="pt-2 text-sm text-foreground/75">Yellow steps wait for a person. Nothing is lost while they do.</p>
            <div className="grid gap-3 sm:grid-cols-3">
                <Box title="Vision service">Document and live face checks</Box>
                <Box title="Face match service">Selfie against the ID photo</Box>
                <Box title="Document service">Turns templates into PDFs</Box>
            </div>
        </div>
    );
}
