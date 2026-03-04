import { Command } from "commander";

/**
 * Interface representing a CLI Command.
 */
export interface MyCliCommand {
    /**
     * Registers the command with the provided program instance.
     * @param program - The commander Command instance.
     */
    register(program: Command): void;
}
