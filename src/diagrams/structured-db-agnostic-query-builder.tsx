import { Arrow, Box, Zone } from "./parts";

export default function StructuredQueryBuilder() {
    return (
        <div>
            <div className="grid gap-3 md:grid-cols-2">
                <Zone title="Your question">
                    <p className="text-lg font-semibold">&quot;Top 5 most expensive transactions in USD&quot;</p>
                </Zone>
                <Zone title="Your real database">
                    <ul className="space-y-1 font-mono text-sm">
                        <li>amount: number</li>
                        <li>currency: USD, EUR or GBP</li>
                        <li>created_at: date</li>
                    </ul>
                </Zone>
            </div>
            <Arrow down label="the AI fills in a form built from your database" />
            <div className="grid md:grid-cols-[1.4fr_auto_1fr] md:items-stretch">
                <dl className="grid grid-cols-[6rem_1fr] gap-y-2 rounded-xl border border-primary bg-primary/35 p-5">
                    <dt className="text-foreground/75">Where</dt><dd className="font-semibold">currency is USD</dd>
                    <dt className="text-foreground/75">Sort by</dt><dd className="font-semibold">amount, highest first</dd>
                    <dt className="text-foreground/75">Limit</dt><dd className="font-semibold">5</dd>
                </dl>
                <Arrow label="doesn&apos;t fit" />
                <Box title="Rejected" tone="wait">A made-up column or a wrong value stops here, before the database</Box>
            </div>
            <Arrow down label="valid, so it gets translated" />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Box title="SQL" tone="good">PostgreSQL, MySQL, SQLite</Box>
                <Box title="MongoDB" tone="good" />
                <Box title="Elasticsearch" tone="good" />
                <Box title="CSV files" tone="good" />
            </div>
        </div>
    );
}
