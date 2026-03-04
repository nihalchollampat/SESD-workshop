# Nexus CLI 🚀

Nexus CLI is a powerful, multipurpose command-line tool built with TypeScript and Node.js. It features 12 custom commands, including integration with 4 external APIs, colored output, and a robust validation layer.

## ✨ Features
- **10+ Custom Commands**: From math helpers to system info.
- **API integrations**:
  - **GitHub**: Fetch user profile data.
  - **Quotes**: Get random inspirational quotes.
  - **Jokes**: Get programming-related jokes.
  - **Weather**: Real-time weather info via `wttr.in`.
- **Rich Aesthetics**: Uses `chalk` for colors and `boxen` for elegant boxed outputs.
- **Validation**: Input validation for numbers and file existence checks.
- **Help Descriptions**: Built-in documentation for every command.

## 🛠 Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone https://github.com/nihalchollampat/SESD-workshop.git
   cd SESD-workshop
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Build the project**:
   ```bash
   npm run build
   ```

4. **Link the CLI locally (optional)**:
   ```bash
   npm link
   ```
   Now you can run it using `mycli`.

## 🚀 Available Commands

| Command | Description | Example |
|---------|-------------|---------|
| `greet [name]` | Greets the user (supports colors) | `mycli greet Nihal --color green` |
| `add <n1> <n2>` | Sum two numbers | `mycli add 10 25` |
| `sub <n1> <n2>` | Subtract two numbers | `mycli sub 50 20` |
| `mult <n1> <n2>` | Multiply two numbers | `mycli mult 5 6` |
| `div <n1> <n2>` | Divide two numbers | `mycli div 100 4` |
| `fileinfo <path>` | Get metadata of a file | `mycli fileinfo package.json` |
| `github <user>` | Get GitHub profile info | `mycli github torvalds` |
| `quote` | Random inspirational quote | `mycli quote` |
| `joke` | Random programming joke | `mycli joke` |
| `weather <city>` | Current weather info | `mycli weather London` |
| `sys` | Display system information | `mycli sys` |
| `pwd [length]` | Generate a secure password | `mycli pwd 16` |

## 💡 Example Usage

### Greeting with custom color
```bash
mycli greet "Alice" --color yellow
```

### GitHub Profile Lookup
```bash
mycli github nihalchollampat
```

### Check System Info
```bash
mycli sys
```

### Generate a 20-character password
```bash
mycli pwd 20
```

## ⚙️ Technologies Used
- [Commander.js](https://github.com/tj/commander.js) - CLI framework
- [Chalk](https://github.com/chalk/chalk) - Terminal string styling
- [Axios](https://github.com/axios/axios) - Promise based HTTP client
- [Boxen](https://github.com/sindresorhus/boxen) - Create boxes in terminal
- [TypeScript](https://www.typescriptlang.org/) - Type safety

---
Developed for the SESD Workshop.
