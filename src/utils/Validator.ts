import chalk from "chalk";

export class Validator {
    /**
     * Validates a string to be a number.
     * @param val - The string to validate.
     * @returns The parsed number if valid.
     */
    public static validateNumber(val: string): number {
        const num = parseFloat(val);
        if (isNaN(num)) {
            console.error(chalk.red(`Error: "${val}" is not a valid number.`));
            process.exit(1);
        }
        return num;
    }

    /**
     * Validates a password length.
     * @param lengthStr - The string to validate.
     * @returns The parsed length if >= 4.
     */
    public static validatePasswordLength(lengthStr: string): number {
        const len = parseInt(lengthStr);
        if (isNaN(len) || len < 4) {
            console.error(chalk.red("Error: Length must be a number >= 4"));
            process.exit(1);
        }
        return len;
    }
}
