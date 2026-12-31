import { Arrow, Box, Zone } from "./parts";

const conversation = [
    ["Who are you?", "Each shop publishes a profile saying what it can do"],
    ["What can we both do?", "Agent and shop agree on the features they share"],
    ["What do you sell?", "Search, compare and pick the right variant"],
    ["I'd like to order", "Open a checkout, pay and follow the order"],
];

export default function ShoppingAgent() {
    return (
        <div className="space-y-4">
            <div className="grid md:grid-cols-[1fr_auto_1.3fr_auto_1fr_auto_1.2fr] md:items-stretch">
                <Box title="Shopper">&quot;Find me headphones and good coffee&quot;</Box>
                <Arrow />
                <Box title="One AI agent" tone="main">
                    Understands the request, searches, compares, fills one cart and checks out
                </Box>
                <Arrow label="tools" />
                <Box title="One UCP client" tone="main">The same code for every shop</Box>
                <Arrow label="UCP" />
                <div className="grid gap-3">
                    <Box title="Electronics shop" tone="good" />
                    <Box title="Coffee shop" tone="good" />
                    <Box title="The next shop" className="border-dashed">Speaks UCP, so it can plug in</Box>
                </div>
            </div>

            <Zone title="What the agent and a shop say to each other over UCP">
                <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {conversation.map(([question, meaning], index) => (
                        <li key={question} className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
                            <p className="font-semibold leading-snug">{index + 1}. {question}</p>
                            <p className="mt-1 text-sm leading-snug text-foreground/75">{meaning}</p>
                        </li>
                    ))}
                </ol>
            </Zone>

            <Zone title="How the agent pays">
                <div className="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
                    <Box title="The agent prepares the order">One cart, even with several shops</Box>
                    <Arrow />
                    <Box title="The shopper approves" tone="wait">Once, with a passkey</Box>
                    <Arrow />
                    <Box title="Each shop gets a limited card token">Made for its own amount, never the real card number</Box>
                </div>
            </Zone>
        </div>
    );
}
