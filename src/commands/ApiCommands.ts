import chalk from "chalk";
import boxen from "boxen";
import { Command } from "commander";
import { MyCliCommand } from "./Command";
import { ApiService } from "../services/ApiService";

export class ApiCommands implements MyCliCommand {
    private apiService: ApiService;

    constructor() {
        this.apiService = new ApiService();
    }

    public register(program: Command): void {
        // GitHub
        program
            .command("github <username>")
            .description("Get GitHub profile information")
            .action(async (username: string) => {
                try {
                    const data = await this.apiService.fetchGithubUser(username);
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

        // Quote
        program
            .command("quote")
            .description("Get a random inspirational quote")
            .action(async () => {
                try {
                    const { q, a } = await this.apiService.fetchRandomQuote();
                    console.log(chalk.italic.yellow(`\n"${q}"`));
                    console.log(chalk.bold.gray(`- ${a}\n`));
                } catch (error) {
                    console.error(chalk.red("Error: Failed to fetch quote."));
                }
            });

        // Joke
        program
            .command("joke")
            .description("Get a random programming joke")
            .action(async () => {
                try {
                    const data = await this.apiService.fetchRandomJoke();
                    console.log(chalk.green(`\n${data.joke}\n`));
                } catch (error) {
                    console.error(chalk.red("Error: Failed to fetch joke."));
                }
            });

        // Weather
        program
            .command("weather <city>")
            .description("Get current weather information")
            .action(async (city: string) => {
                try {
                    const data = await this.apiService.fetchWeather(city);
                    console.log(chalk.blueBright(`\n${data}`));
                } catch (error) {
                    console.error(chalk.red(`Error: Could not get weather for "${city}".`));
                }
            });
    }
}
