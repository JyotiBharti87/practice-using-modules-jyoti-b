const yargs = require("yargs");
const chalk = require("chalk");

//Use yargs to parse a --city argument provided by the user.
const argv = yargs(process.argv.slice(2))
  .option("city", {
    alias: "c", // c works as a c or city
    type: "string",
    description: "City name",
    demandOption: true, // city argument is required
  })
  .help().argv;

//Simulate fetching weather data by returning a hardcoded response for different cities.
const getWeatherCity = (city) => {
  const cityWeatherData = {
    "San Antonio": { temp: "20°F", condition: "Cloudy" },
    Miami: { temp: "28°F", condition: "Rainy" },
    Atlanta: { temp: "25°F", condition: "Sunny" },
    "Saint Louis": { temp: "5°F", condition: "Snowy" },
  };
  return (
    cityWeatherData[city] || {
      temp: "N/A",
      condition: "Weather Data is not available",
    }
  );
};

// Fetch simulated weather
const weather = getWeatherCity(argv.city);

//Use chalk to style the output, emphasizing the city name and weather details.
//chalk is a Node.js library that lets you style text in the terminal.
console.log(chalk.blue.bold("Weather Report"));
console.log(chalk.green("City:"), chalk.yellow.bold(argv.city));
console.log(chalk.red("Temperature:"), chalk.white(weather.temp));
console.log(chalk.green("Condition:"), chalk.white(weather.condition));
