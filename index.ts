#!/usr/bin/env node
import { CliEngine } from "./src/engine/CliEngine";

/**
 * Entry point for the CLI application.
 */
function main() {
    const engine = new CliEngine();
    engine.run(process.argv);
}

main();
