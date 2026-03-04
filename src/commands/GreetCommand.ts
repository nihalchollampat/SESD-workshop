import chalk from "chalk";
import { Command } from "commander";
import { MyCliCommand } from "./Command";

export class GreetCommand implements MyCliCommand {
    public register(program: Command): void {
        program
            .command("greet [name]")
            .description("Greet someone with style")
            .option("-c, --color <color>", "Greeting color (blue, green, yellow, red)", "blue")
            .action((name: string = "Friend", options: { color: string }) => {
                const greeting = `Hello, ${name}!`;
                const color = options.color as any;
                console.log(chalk[color] ? (chalk as any)[color](greeting) : chalk.blue(greeting));
            });
    }
}
