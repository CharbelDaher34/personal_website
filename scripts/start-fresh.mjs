// Swaps the current owner's content for a blank example, so you can fill in your own.
// It overwrites src/data/portfolio.json and empties public/images.
import { copyFileSync, mkdirSync, rmSync } from "node:fs";

copyFileSync("src/data/portfolio.example.json", "src/data/portfolio.json");
rmSync("public/images", { recursive: true, force: true });
mkdirSync("public/images");
console.log("Done. Now edit src/data/portfolio.json and add your images to public/images.");
