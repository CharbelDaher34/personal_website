import { Arrow, Box, Zone } from "./parts";

export default function PersonalWebsite() {
    return (
        <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
            <Zone title="What you write">
                <div className="grid gap-3">
                    <Box title="portfolio.json" tone="wait">Your name, jobs and projects</Box>
                    <Box title="Diagrams" tone="wait">HTML, one file per project</Box>
                    <Box title="Images" tone="wait">Photos and covers</Box>
                </div>
            </Zone>
            <Arrow label="push" />
            <Box title="Next.js build on Vercel" tone="main">Checks the content, then creates everything in advance</Box>
            <Arrow label="publish" />
            <Zone title="What people get">
                <div className="grid gap-3">
                    <Box title="Website" tone="good">Fast, ready-made pages</Box>
                    <Box title="CV" tone="good">A PDF from the same information</Box>
                    <Box title="Contact form" tone="good">Sends an email through Resend</Box>
                </div>
            </Zone>
        </div>
    );
}
