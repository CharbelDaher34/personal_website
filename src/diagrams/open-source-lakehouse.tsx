import { Arrow, Box } from "./parts";

export default function OpenSourceLakehouse() {
    return (
        <div className="space-y-2">
            <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
                <Box title="Banking app">A customer makes a payment</Box>
                <Arrow label="saved" />
                <Box title="PostgreSQL">The bank&apos;s normal database</Box>
                <Arrow label="each change" />
                <Box title="Debezium and Kafka" tone="main">Turn every change into a stream</Box>
            </div>
            <Arrow down label="Spark cleans it in three stages" />
            <div className="grid gap-3 md:grid-cols-3 md:items-end">
                <div className="rounded-xl border-2 border-[#c98a5b] bg-[#c98a5b]/10 px-4 py-4">
                    <p className="font-semibold text-[#e3b08a]">1. Bronze</p>
                    <p className="mt-1 text-sm text-foreground/75">Every event, exactly as it came</p>
                </div>
                <div className="rounded-xl border-2 border-[#c3ccda] bg-[#c3ccda]/10 px-4 py-4 md:py-8">
                    <p className="font-semibold text-[#dfe5ee]">2. Silver</p>
                    <p className="mt-1 text-sm text-foreground/75">Clean tables, with deleted rows marked</p>
                </div>
                <div className="rounded-xl border-2 border-[#f0c24b] bg-[#f0c24b]/10 px-4 py-4 md:py-12">
                    <p className="font-semibold text-[#f5d582]">3. Gold</p>
                    <p className="mt-1 text-sm text-foreground/75">The numbers the models learn from</p>
                </div>
            </div>
            <Arrow down label="read through Trino" />
            <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
                <Box title="Training">Learns from the Gold tables</Box>
                <Arrow />
                <Box title="Prediction API" tone="main">Loads the trained models</Box>
                <Arrow />
                <Box title="Fraud and credit scores" tone="good">Ready for the bank to use</Box>
            </div>
        </div>
    );
}
