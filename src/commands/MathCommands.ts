import chalk from "chalk";
import { Command } from "commander";
import { MyCliCommand } from "./Command";
import { Validator } from "../utils/Validator";

export class MathCommands implements MyCliCommand {
    public register(program: Command): void {
        // Add
        program
            .command("add <n1> <n2>")
            .description("Add two numbers")
            .action((n1: string, n2: string) => {
                const sum = Validator.validateNumber(n1) + Validator.validateNumber(n2);
                console.log(chalk.green(`Result: ${n1} + ${n2} = ${sum}`));
            });

        // Subtract
        program
            .command("sub <n1> <n2>")
            .description("Subtract two numbers")
            .action((n1: string, n2: string) => {
                const diff = Validator.validateNumber(n1) - Validator.validateNumber(n2);
                console.log(chalk.yellow(`Result: ${n1} - ${n2} = ${diff}`));
            });

        // Multiply
        program
            .command("mult <n1> <n2>")
            .description("Multiply two numbers")
            .action((n1: string, n2: string) => {
                const prod = Validator.validateNumber(n1) * Validator.validateNumber(n2);
                console.log(chalk.magenta(`Result: ${n1} * ${n2} = ${prod}`));
            });

        // Divide
        program
            .command("div <n1> <n2>")
            .description("Divide two numbers")
            .action((n1: string, n2: string) => {
                const num1 = Validator.validateNumber(n1);
                const num2 = Validator.validateNumber(n2);
                if (num2 === 0) {
                    console.error(chalk.red("Error: Cannot divide by zero."));
                    process.exit(1);
                }
                console.log(chalk.cyan(`Result: ${n1} / ${n2} = ${num1 / num2}`));
            });
    }
}
