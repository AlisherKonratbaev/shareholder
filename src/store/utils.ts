export function generateRandomHexColor() {
    // Generate a random integer between 0 and 16777215 (0xFFFFFF)
    const randomNumber = Math.floor(Math.random() * 16777215);

    // Convert the number to a hexadecimal string
    let hexColor = randomNumber.toString(16);

    // Pad with leading zeros if the hex string is less than 6 characters long
    hexColor = hexColor.padStart(6, '0');

    return `#${hexColor.toUpperCase()}`;
}