import chalk from "chalk";
import boxen from "boxen";
import * as fs from "fs";
import * as path from "path";
import * as os from "os";
import { Command } from "commander";
import { MyCliCommand } from "./Command";
import { Validator } from "../utils/Validator";

export class SystemCommands implements MyCliCommand {
    public register(program: Command): void {
        // File Info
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

        // System Info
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

        // Password Generator
        program
            .command("pwd [length]")
            .description("Generate a secure random password")
            .action((lengthStr: string = "12") => {
                const len = Validator.validatePasswordLength(lengthStr);
                const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
                let password = "";
                for (let i = 0; i < len; i++) {
                    password += charset.charAt(Math.floor(Math.random() * charset.length));
                }
                console.log(chalk.bold.green(`Generated Password: ${password}`));
            });
    }
}
