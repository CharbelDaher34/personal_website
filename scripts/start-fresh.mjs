// Swaps the current owner's content for a blank example, so you can fill in your own.
// It overwrites src/data/portfolio.json, empties public/images and removes the owner's diagrams.
import { copyFileSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

copyFileSync("src/data/portfolio.example.json", "src/data/portfolio.json");
rmSync("public/images", { recursive: true, force: true });
mkdirSync("public/images");

const keep = ["parts.tsx", "example-project.tsx", "index.ts"];
for (const file of readdirSync("src/diagrams")) {
    if (!keep.includes(file)) rmSync(`src/diagrams/${file}`);
}
writeFileSync("src/diagrams/index.ts", `import { ComponentType } from "react";
import ExampleProject from "./example-project";

/** Hand-made diagrams, by project slug. */
export const diagrams: Record<string, ComponentType> = {
    "example-project": ExampleProject,
};
`);
console.log("Done. Now edit src/data/portfolio.json and add your images to public/images.");
