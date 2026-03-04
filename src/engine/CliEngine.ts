import { Command } from "commander";
import { MyCliCommand } from "../commands/Command";
import { GreetCommand } from "../commands/GreetCommand";
import { MathCommands } from "../commands/MathCommands";
import { ApiCommands } from "../commands/ApiCommands";
import { SystemCommands } from "../commands/SystemCommands";

export class CliEngine {
    private program: Command;
    private commands: MyCliCommand[];

    constructor() {
        this.program = new Command();
        this.commands = [
            new GreetCommand(),
            new MathCommands(),
            new ApiCommands(),
            new SystemCommands()
        ];
        this.setupMetadata();
    }

    /**
     * Set up basic metadata for the CLI.
     */
    private setupMetadata(): void {
        this.program
            .name("mycli")
            .description("Nexus CLI - A powerful multipurpose assistant")
            .version("1.0.0");
    }

    /**
     * Register all registered commands with the engine.
     */
    public registerCommands(): void {
        this.commands.forEach((cmd) => cmd.register(this.program));
    }

    /**
     * Run the CLI application.
     * @param argv - Process arguments.
     */
    public run(argv: string[]): void {
        this.registerCommands();
        this.program.parse(argv);
    }
}
