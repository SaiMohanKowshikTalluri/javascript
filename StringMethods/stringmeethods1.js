//signup forms, password validation, SMS character counting
var username = "Sai123";
if (username.length < 6) {
    console.log("Username must be at least 6 characters");
}
//searching, comparing user input, database entries
var country = "india";
console.log(country.toUpperCase());  // INDIA
//login forms, removing accidental spaces
var email = "  example@gmail.com   ";
console.log(email.trim());
//e-commerce search, message scanning, spam detection
var product = "Samsung Galaxy S24";
if (product.includes("Galaxy")) {
    console.log("Samsung phone found!");
}
//let log = "Error: Database connection failed";
var log = "Error: Database connection failed";
var pos = log.indexOf("Error");
console.log(pos); // 0
//reading OTP, parsing messages, extracting IDs
var otpMessage = "Your OTP is 5932";
var otp = otpMessage.slice(12);
console.log(otp); // 5932
//date formatting, parsing URLs, extracting filenames
var date = "2025-11-16";
var year = date.substring(0, 4);
console.log(year); // 2025
//banking apps, hiding phone numbers, GDPR compliance
var card = "1234 5678 9876 5432";
var masked = card.replace(/\d{12}/, "**** **** ****");
console.log(masked);
//hashtags, interests, CSV data, filters
var tags = "java,python,javascript";
var arr = tags.split(",");
console.log(arr);
//upload validation, URL checking
var file = "resume.pdf";
if (file.endsWith(".pdf")) {
    console.log("Valid resume file");
}
//product codes, ID validation
var code = "X934";
if (code.charAt(0) === "X") {
    console.log("Special product code");
}
//dynamic UI messages
var first = "Hello";
var second = "World";
console.log(first.concat(" ", second));