import { Arrow, Box, Zone } from "./parts";

const steps = ["Load the base model", "Train only a small part of it", "Test it, and stop when it no longer improves", "Save the best version"];

export default function ModularTrainingFramework() {
    return (
        <div className="space-y-4">
            <div className="grid md:grid-cols-[1fr_auto_1.6fr_auto_1fr] md:items-stretch">
                <Zone title="You write two classes">
                    <div className="grid gap-3">
                        <Box title="Data processor" tone="wait">What your examples look like</Box>
                        <Box title="Evaluator" tone="wait">What a good answer is</Box>
                    </div>
                </Zone>
                <Arrow label="plug in" />
                <Zone title="The framework does the rest">
                    <ol className="grid gap-2 text-sm">
                        {steps.map((step, index) => (
                            <li key={step} className="rounded-lg border border-primary bg-primary/35 px-3 py-2">{index + 1}. {step}</li>
                        ))}
                    </ol>
                </Zone>
                <Arrow label="you get" />
                <Zone title="A model for your task">
                    <div className="grid gap-3">
                        <Box title="LoRA adapter" tone="good">The best version</Box>
                        <Box title="Scores" tone="good">How well it does</Box>
                        <Box title="GGUF file" tone="good">With one more script, runs on ordinary hardware</Box>
                    </div>
                </Zone>
            </div>
            <Zone title="Why LoRA keeps it cheap">
                <div className="flex h-14 overflow-hidden rounded-xl border border-white/15 text-sm">
                    <div className="flex flex-1 items-center bg-white/5 px-4">The original model stays frozen</div>
                    <div className="flex w-32 items-center justify-center bg-primary px-2 text-center font-semibold leading-tight">Small part that learns</div>
                </div>
            </Zone>
        </div>
    );
}
