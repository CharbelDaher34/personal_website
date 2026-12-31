import { Arrow, Box, Zone } from "./parts";

export default function LiveGamePlatform() {
    return (
        <div className="space-y-4">
            <Zone title="A player makes a move">
                <div className="grid md:grid-cols-[1fr_auto_1.7fr_auto_1fr] md:items-stretch">
                    <Box title="Player's phone">Shows the game and sends each move</Box>
                    <Arrow label="move" />
                    <div className="rounded-xl border border-primary bg-primary/35 p-4">
                        <p className="font-semibold">The server decides</p>
                        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
                            <li className="rounded-lg bg-black/35 p-3">Is there time left?</li>
                            <li className="rounded-lg bg-black/35 p-3">Is the answer right?</li>
                            <li className="rounded-lg bg-black/35 p-3">How many points?</li>
                        </ul>
                        <p className="mt-3 text-sm text-foreground/75">FastAPI and one game engine for every game</p>
                    </div>
                    <Arrow label="score" />
                    <Box title="Leaderboards" tone="good">Background jobs keep them up to date</Box>
                </div>
            </Zone>

            <Zone title="Two players, one live match">
                <div className="grid md:grid-cols-[1fr_auto_1.7fr_auto_1fr] md:items-stretch">
                    <Box title="Player one" />
                    <Arrow label="live" />
                    <Box title="The server plays the game" tone="main">It sends the same match to both phones over WebSockets</Box>
                    <Arrow label="live" back />
                    <Box title="Player two" />
                </div>
            </Zone>

            <Zone title="What keeps it running every day">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <Box title="Back office">The team picks games and manages content</Box>
                    <Box title="Scheduled jobs">Tomorrow&apos;s games are built ahead</Box>
                    <Box title="PostgreSQL and Redis">Lasting data and shared live state</Box>
                    <Box title="Safe releases">Tested, backed up, then swapped with no gap</Box>
                </div>
            </Zone>
        </div>
    );
}
