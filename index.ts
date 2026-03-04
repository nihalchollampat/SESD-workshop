#!/usr/bin/env node
import { Command } from "commander";
import chalk from "chalk";
import axios from "axios";
import * as fs from "fs";
import * as path from "path";
import * as os from "os";
import boxen from "boxen";

const program = new Command();

// --- Configuration ---
program
    .name("mycli")
    .description("Nexus CLI - A powerful multipurpose assistant")
    .version("1.0.0");

// --- Helper Functions / Validation ---
const validateNumber = (val: string): number => {
    const num = parseFloat(val);
    if (isNaN(num)) {
        console.error(chalk.red(`Error: "${val}" is not a valid number.`));
        process.exit(1);
    }
    return num;
};

// --- Commands ---

// 1. Greet
program
    .command("greet [name]")
    .description("Greet someone with style")
    .option("-c, --color <color>", "Greeting color (blue, green, yellow, red)", "blue")
    .action((name: string = "Friend", options: { color: string }) => {
        const greeting = `Hello, ${name}!`;
        const color = options.color as any;
        console.log(chalk[color] ? (chalk as any)[color](greeting) : chalk.blue(greeting));
    });

// 2. Add
program
    .command("add <n1> <n2>")
    .description("Add two numbers")
    .action((n1: string, n2: string) => {
        const sum = validateNumber(n1) + validateNumber(n2);
        console.log(chalk.green(`Result: ${n1} + ${n2} = ${sum}`));
    });

// 3. Subtract
program
    .command("sub <n1> <n2>")
    .description("Subtract two numbers")
    .action((n1: string, n2: string) => {
        const diff = validateNumber(n1) - validateNumber(n2);
        console.log(chalk.yellow(`Result: ${n1} - ${n2} = ${diff}`));
    });

// 4. Multiply
program
    .command("mult <n1> <n2>")
    .description("Multiply two numbers")
    .action((n1: string, n2: string) => {
        const prod = validateNumber(n1) * validateNumber(n2);
        console.log(chalk.magenta(`Result: ${n1} * ${n2} = ${prod}`));
    });

// 5. Divide
program
    .command("div <n1> <n2>")
    .description("Divide two numbers")
    .action((n1: string, n2: string) => {
        const num1 = validateNumber(n1);
        const num2 = validateNumber(n2);
        if (num2 === 0) {
            console.error(chalk.red("Error: Cannot divide by zero."));
            process.exit(1);
        }
        console.log(chalk.cyan(`Result: ${n1} / ${n2} = ${num1 / num2}`));
    });

// 6. File Info
program
    .command("fileinfo <filename>")
    .description("Get information about a file")
    .action((filename: string) => {
        const filePath = path.resolve(process.cwd(), filename);
        if (!fs.existsSync(filePath)) {
            console.error(chalk.red(`Error: File "${filename}" not found.`));
            return;
        }
        const stats = fs.statSync(filePath);
        const info = [
            `Size: ${stats.size} bytes`,
            `Created: ${stats.birthtime.toLocaleString()}`,
            `Modified: ${stats.mtime.toLocaleString()}`,
            `Type: ${stats.isDirectory() ? "Directory" : "File"}`
        ].join("\n");
        console.log(boxen(chalk.cyan(info), { padding: 1, title: filename, borderStyle: "round" }));
    });

// 7. GitHub User Info (API 1)
program
    .command("github <username>")
    .description("Get GitHub profile information")
    .action(async (username: string) => {
        try {
            const response = await axios.get(`https://api.github.com/users/${username}`);
            const data = response.data;
            const info = [
                `Name: ${data.name || "N/A"}`,
                `Bio: ${data.bio || "No bio"}`,
                `Public Repos: ${data.public_repos}`,
                `Followers: ${data.followers}`,
                `Following: ${data.following}`
            ].join("\n");
            console.log(boxen(chalk.blue(info), { padding: 1, title: `GitHub: ${username}`, borderStyle: "double" }));
        } catch (error) {
            console.error(chalk.red(`Error: Could not find user "${username}".`));
        }
    });

// 8. Random Quote (API 2)
program
    .command("quote")
    .description("Get a random inspirational quote")
    .action(async () => {
        try {
            const response = await axios.get("https://zenquotes.io/api/random");
            const { q, a } = response.data[0];
            console.log(chalk.italic.yellow(`\n"${q}"`));
            console.log(chalk.bold.gray(`- ${a}\n`));
        } catch (error) {
            console.error(chalk.red("Error: Failed to fetch quote."));
        }
    });

// 9. Random Joke (API 3)
program
    .command("joke")
    .description("Get a random programming joke")
    .action(async () => {
        try {
            const response = await axios.get("https://v2.jokeapi.dev/joke/Programming?type=single");
            console.log(chalk.green(`\n${response.data.joke}\n`));
        } catch (error) {
            console.error(chalk.red("Error: Failed to fetch joke."));
        }
    });

// 10. Weather (API 4)
program
    .command("weather <city>")
    .description("Get current weather information")
    .action(async (city: string) => {
        try {
            const response = await axios.get(`https://wttr.in/${city}?format=3`);
            console.log(chalk.blueBright(`\n${response.data}`));
        } catch (error) {
            console.error(chalk.red(`Error: Could not get weather for "${city}".`));
        }
    });

// 11. System Info
program
    .command("sys")
    .description("Display system information")
    .action(() => {
        const sysInfo = [
            `OS: ${os.type()} ${os.release()}`,
            `Architecture: ${os.arch()}`,
            `CPU: ${os.cpus()[0].model}`,
            `Free Memory: ${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
            `Total Memory: ${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`
        ].join("\n");
        console.log(boxen(chalk.white(sysInfo), { padding: 1, title: "System Info", borderStyle: "classic" }));
    });

// 12. Password Generator
program
    .command("pwd [length]")
    .description("Generate a secure random password")
    .action((length: string = "12") => {
        const len = parseInt(length);
        if (isNaN(len) || len < 4) {
            console.error(chalk.red("Error: Length must be a number >= 4"));
            return;
        }
        const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
        let password = "";
        for (let i = 0; i < len; i++) {
            password += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        console.log(chalk.bold.green(`Generated Password: ${password}`));
    });

program.parse(process.argv);
