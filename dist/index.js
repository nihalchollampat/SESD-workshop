#!/usr/bin/env node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const axios_1 = __importDefault(require("axios"));
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const os = __importStar(require("os"));
const boxen_1 = __importDefault(require("boxen"));
const program = new commander_1.Command();
// --- Configuration ---
program
    .name("mycli")
    .description("Nexus CLI - A powerful multipurpose assistant")
    .version("1.0.0");
// --- Helper Functions / Validation ---
const validateNumber = (val) => {
    const num = parseFloat(val);
    if (isNaN(num)) {
        console.error(chalk_1.default.red(`Error: "${val}" is not a valid number.`));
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
    .action((name = "Friend", options) => {
    const greeting = `Hello, ${name}!`;
    const color = options.color;
    console.log(chalk_1.default[color] ? chalk_1.default[color](greeting) : chalk_1.default.blue(greeting));
});
// 2. Add
program
    .command("add <n1> <n2>")
    .description("Add two numbers")
    .action((n1, n2) => {
    const sum = validateNumber(n1) + validateNumber(n2);
    console.log(chalk_1.default.green(`Result: ${n1} + ${n2} = ${sum}`));
});
// 3. Subtract
program
    .command("sub <n1> <n2>")
    .description("Subtract two numbers")
    .action((n1, n2) => {
    const diff = validateNumber(n1) - validateNumber(n2);
    console.log(chalk_1.default.yellow(`Result: ${n1} - ${n2} = ${diff}`));
});
// 4. Multiply
program
    .command("mult <n1> <n2>")
    .description("Multiply two numbers")
    .action((n1, n2) => {
    const prod = validateNumber(n1) * validateNumber(n2);
    console.log(chalk_1.default.magenta(`Result: ${n1} * ${n2} = ${prod}`));
});
// 5. Divide
program
    .command("div <n1> <n2>")
    .description("Divide two numbers")
    .action((n1, n2) => {
    const num1 = validateNumber(n1);
    const num2 = validateNumber(n2);
    if (num2 === 0) {
        console.error(chalk_1.default.red("Error: Cannot divide by zero."));
        process.exit(1);
    }
    console.log(chalk_1.default.cyan(`Result: ${n1} / ${n2} = ${num1 / num2}`));
});
// 6. File Info
program
    .command("fileinfo <filename>")
    .description("Get information about a file")
    .action((filename) => {
    const filePath = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(filePath)) {
        console.error(chalk_1.default.red(`Error: File "${filename}" not found.`));
        return;
    }
    const stats = fs.statSync(filePath);
    const info = [
        `Size: ${stats.size} bytes`,
        `Created: ${stats.birthtime.toLocaleString()}`,
        `Modified: ${stats.mtime.toLocaleString()}`,
        `Type: ${stats.isDirectory() ? "Directory" : "File"}`
    ].join("\n");
    console.log((0, boxen_1.default)(chalk_1.default.cyan(info), { padding: 1, title: filename, borderStyle: "round" }));
});
// 7. GitHub User Info (API 1)
program
    .command("github <username>")
    .description("Get GitHub profile information")
    .action(async (username) => {
    try {
        const response = await axios_1.default.get(`https://api.github.com/users/${username}`);
        const data = response.data;
        const info = [
            `Name: ${data.name || "N/A"}`,
            `Bio: ${data.bio || "No bio"}`,
            `Public Repos: ${data.public_repos}`,
            `Followers: ${data.followers}`,
            `Following: ${data.following}`
        ].join("\n");
        console.log((0, boxen_1.default)(chalk_1.default.blue(info), { padding: 1, title: `GitHub: ${username}`, borderStyle: "double" }));
    }
    catch (error) {
        console.error(chalk_1.default.red(`Error: Could not find user "${username}".`));
    }
});
// 8. Random Quote (API 2)
program
    .command("quote")
    .description("Get a random inspirational quote")
    .action(async () => {
    try {
        const response = await axios_1.default.get("https://zenquotes.io/api/random");
        const { q, a } = response.data[0];
        console.log(chalk_1.default.italic.yellow(`\n"${q}"`));
        console.log(chalk_1.default.bold.gray(`- ${a}\n`));
    }
    catch (error) {
        console.error(chalk_1.default.red("Error: Failed to fetch quote."));
    }
});
// 9. Random Joke (API 3)
program
    .command("joke")
    .description("Get a random programming joke")
    .action(async () => {
    try {
        const response = await axios_1.default.get("https://v2.jokeapi.dev/joke/Programming?type=single");
        console.log(chalk_1.default.green(`\n${response.data.joke}\n`));
    }
    catch (error) {
        console.error(chalk_1.default.red("Error: Failed to fetch joke."));
    }
});
// 10. Weather (API 4)
program
    .command("weather <city>")
    .description("Get current weather information")
    .action(async (city) => {
    try {
        const response = await axios_1.default.get(`https://wttr.in/${city}?format=3`);
        console.log(chalk_1.default.blueBright(`\n${response.data}`));
    }
    catch (error) {
        console.error(chalk_1.default.red(`Error: Could not get weather for "${city}".`));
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
    console.log((0, boxen_1.default)(chalk_1.default.white(sysInfo), { padding: 1, title: "System Info", borderStyle: "classic" }));
});
// 12. Password Generator
program
    .command("pwd [length]")
    .description("Generate a secure random password")
    .action((length = "12") => {
    const len = parseInt(length);
    if (isNaN(len) || len < 4) {
        console.error(chalk_1.default.red("Error: Length must be a number >= 4"));
        return;
    }
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let password = "";
    for (let i = 0; i < len; i++) {
        password += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    console.log(chalk_1.default.bold.green(`Generated Password: ${password}`));
});
program.parse(process.argv);
