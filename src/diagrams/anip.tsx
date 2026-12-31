import { Arrow, Box, Zone } from "./parts";

export default function Anip() {
    return (
        <div className="grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
            <Zone title="In the background, every 6 to 12 hours">
                <Box title="Six news sources">Fetched by Airflow</Box>
                <Arrow down />
                <div className="rounded-xl border border-primary bg-primary/35 p-4">
                    <p className="font-semibold">Spark sends each article to three models</p>
                    <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
                        <li className="rounded-lg bg-black/35 p-3">What is it about?</li>
                        <li className="rounded-lg bg-black/35 p-3">Is it positive or negative?</li>
                        <li className="rounded-lg bg-black/35 p-3">What does it mean?</li>
                    </ul>
                </div>
                <p className="mt-3 text-sm text-foreground/75">MLflow keeps every version of the topic and sentiment models.</p>
            </Zone>
            <div className="flex flex-col justify-center">
                <Arrow down label="articles and labels in" className="lg:[&_svg]:-rotate-90" />
                <Box title="News database" tone="good" className="lg:w-48">PostgreSQL with vector search, shared by both sides</Box>
                <Arrow down label="matching articles out" className="lg:[&_svg]:-rotate-90" />
            </div>
            <Zone title="When someone asks a question">
                <Box title="&quot;What happened in AI this week?&quot;" />
                <Arrow down />
                <Box title="Chat agent" tone="main">Searches where you tell it to</Box>
                <Arrow down label="one of these, or both" />
                <div className="grid gap-3 sm:grid-cols-2">
                    <Box title="The database">Articles already sorted</Box>
                    <Box title="The web">For what is new</Box>
                </div>
                <Arrow down />
                <Box title="An answer" tone="good">With its sources</Box>
            </Zone>
        </div>
    );
}
