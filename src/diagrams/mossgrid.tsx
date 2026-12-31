import { Arrow, Box, Zone } from "./parts";

export default function Mossgrid() {
    return (
        <div className="space-y-4">
            <Zone title="Two phones, no internet">
                <div className="grid md:grid-cols-[1fr_auto_1.4fr_auto_1fr] md:items-stretch">
                    <Box title="Your phone" tone="good">Your move shows here</Box>
                    <Arrow label="move" />
                    <div className="grid gap-3">
                        <Box title="Shared Wi-Fi or hotspot" tone="main">The phones find each other on their own</Box>
                        <Box title="Bluetooth" className="border-dashed">The backup when there is no shared network</Box>
                    </div>
                    <Arrow label="move" back />
                    <Box title="Your friend&apos;s phone" tone="good">And here, at the same moment</Box>
                </div>
            </Zone>

            <Zone title="Playing alone, everything is already on the phone">
                <div className="grid gap-3 sm:grid-cols-3">
                    <Box title="Levels made ahead">100 in each puzzle game, shipped with the app</Box>
                    <Box title="Daily puzzles">Made on the phone itself</Box>
                    <Box title="Progress">Saved on the phone, with an optional online copy</Box>
                </div>
            </Zone>

            <Zone title="One set of rules, written once in Rust">
                <div className="grid md:grid-cols-[1fr_auto_1fr] md:items-center">
                    <Box title="Game engine" tone="main">Makes the puzzles, checks the moves and solves the levels</Box>
                    <Arrow label="built twice" />
                    <div className="grid gap-3">
                        <Box title="Native Android library">For the board and puzzle games</Box>
                        <Box title="WebAssembly">For the arcade games, drawn with three.js</Box>
                    </div>
                </div>
            </Zone>
        </div>
    );
}
