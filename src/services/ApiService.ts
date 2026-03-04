import axios from "axios";

export interface GithubData {
    name: string;
    bio: string;
    public_repos: number;
    followers: number;
    following: number;
}

export interface QuoteData {
    q: string;
    a: string;
}

export interface JokeData {
    joke: string;
}

export class ApiService {
    /**
     * Fetch GitHub user data.
     * @param username - The GitHub username.
     */
    public async fetchGithubUser(username: string): Promise<GithubData> {
        const response = await axios.get<GithubData>(`https://api.github.com/users/${username}`);
        return response.data;
    }

    /**
     * Fetch a random inspirational quote.
     */
    public async fetchRandomQuote(): Promise<QuoteData> {
        const response = await axios.get<QuoteData[]>("https://zenquotes.io/api/random");
        return response.data[0];
    }

    /**
     * Fetch a random programming joke.
     */
    public async fetchRandomJoke(): Promise<JokeData> {
        const response = await axios.get<JokeData>("https://v2.jokeapi.dev/joke/Programming?type=single");
        return response.data;
    }

    /**
     * Fetch current weather for a city.
     * @param city - The city name.
     */
    public async fetchWeather(city: string): Promise<string> {
        const response = await axios.get<string>(`https://wttr.in/${city}?format=3`);
        return response.data;
    }
}
