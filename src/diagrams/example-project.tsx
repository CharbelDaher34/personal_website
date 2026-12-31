import { Arrow, Box, Zone } from "./parts";

/** Copy this file, name it after your project's slug, then add it to index.ts. */
export default function ExampleProject() {
    return (
        <Zone title="What happens when someone uses it">
            <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
                <Box title="Website">What people see</Box>
                <Arrow label="request" />
                <Box title="API" tone="main">Where the rules live</Box>
                <Arrow />
                <Box title="Database" tone="good">What is stored</Box>
            </div>
        </Zone>
    );
}
