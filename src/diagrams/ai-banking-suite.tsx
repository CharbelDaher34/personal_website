import { Arrow, Box, Zone } from "./parts";

const modules = ["Assistant", "Journeys", "Fraud", "Forecast", "Goals", "Financial health", "Insights", "Daily brief", "Merchants", "Recurring", "Card advice", "Card design", "Travel"];

export default function AiBankingSuite() {
    return (
        <div className="space-y-2">
            <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-stretch">
                <Box title="Bank's core systems">Accounts, cards, payments</Box>
                <Arrow label="data in" />
                <Box title="Gateway" tone="main">The only way in</Box>
                <Arrow />
                <Box title="Intake">Refuses bad records with a clear reason</Box>
                <Arrow />
                <Box title="Shared data">One clean model with full history</Box>
            </div>
            <Arrow down label="modules read it, but can't change it" />
            <Zone title="13 AI modules, each with its own tables">
                <ul className="flex flex-wrap gap-2">
                    {modules.map((name) => (
                        <li key={name} className="rounded-lg border border-emerald-400/60 bg-emerald-400/10 px-3 py-2 text-sm font-medium">{name}</li>
                    ))}
                </ul>
            </Zone>
            <Arrow down label="results out" />
            <div className="grid md:grid-cols-[1fr_auto_1.3fr_auto_1fr] md:items-stretch">
                <Box title="Web components, APIs, events">Three ways to use a result</Box>
                <Arrow />
                <Box title="The same gateway" tone="main">Checks the customer, and which modules the licence turns on</Box>
                <Arrow />
                <Box title="Bank's own app" tone="good">Where customers see it</Box>
            </div>
            <div className="grid gap-3 pt-4 sm:grid-cols-3">
                <Box title="Scheduler">Updates modules in the right order</Box>
                <Box title="Change stream">Kafka and Debezium</Box>
                <Box title="Audit log">Shows if a record was changed</Box>
            </div>
        </div>
    );
}
