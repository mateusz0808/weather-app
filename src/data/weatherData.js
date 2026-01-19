export const weatherData = [
  {
    id: 1,
    city: "Warszawa",
    temperature: 18,
    condition: "sunny",
    windSpeed: 12,
    windDirection: "NE",
    clouds: 20,
    precipitation: {
      probability: 10,
      type: "brak",
      amount: 0
    },
    forecast: [
      { day: "Pon", temperature: 20, condition: "sunny" },
      { day: "Wt", temperature: 22, condition: "cloudy" },
      { day: "Śr", temperature: 19, condition: "rain" },
      { day: "Czw", temperature: 18, condition: "rain" },
      { day: "Pt", temperature: 21, condition: "sunny" }
    ]
  },
  {
    id: 2,
    city: "Kraków",
    temperature: 16,
    condition: "cloudy",
    windSpeed: 8,
    windDirection: "W",
    clouds: 60,
    precipitation: {
      probability: 30,
      type: "deszcz",
      amount: 2
    },
    forecast: [
      { day: "Pon", temperature: 17, condition: "cloudy" },
      { day: "Wt", temperature: 18, condition: "rain" },
      { day: "Śr", temperature: 16, condition: "rain" },
      { day: "Czw", temperature: 17, condition: "cloudy" },
      { day: "Pt", temperature: 19, condition: "sunny" }
    ]
  },
  {
    id: 3,
    city: "Gdańsk",
    temperature: 14,
    condition: "windy",
    windSpeed: 20,
    windDirection: "N",
    clouds: 50,
    precipitation: {
      probability: 20,
      type: "brak",
      amount: 0
    },
    forecast: [
      { day: "Pon", temperature: 15, condition: "windy" },
      { day: "Wt", temperature: 14, condition: "cloudy" },
      { day: "Śr", temperature: 13, condition: "rain" },
      { day: "Czw", temperature: 14, condition: "windy" },
      { day: "Pt", temperature: 16, condition: "sunny" }
    ]
  },
  {
    id: 4,
    city: "Wrocław",
    temperature: 19,
    condition: "sunny",
    windSpeed: 10,
    windDirection: "SW",
    clouds: 15,
    precipitation: {
      probability: 5,
      type: "brak",
      amount: 0
    },
    forecast: [
      { day: "Pon", temperature: 21, condition: "sunny" },
      { day: "Wt", temperature: 22, condition: "sunny" },
      { day: "Śr", temperature: 20, condition: "cloudy" },
      { day: "Czw", temperature: 19, condition: "rain" },
      { day: "Pt", temperature: 21, condition: "sunny" }
    ]
  },
  {
    id: 5,
    city: "Poznań",
    temperature: 17,
    condition: "cloudy",
    windSpeed: 9,
    windDirection: "E",
    clouds: 40,
    precipitation: {
      probability: 15,
      type: "brak",
      amount: 0
    },
    forecast: [
      { day: "Pon", temperature: 18, condition: "cloudy" },
      { day: "Wt", temperature: 19, condition: "sunny" },
      { day: "Śr", temperature: 17, condition: "cloudy" },
      { day: "Czw", temperature: 16, condition: "rain" },
      { day: "Pt", temperature: 18, condition: "sunny" }
    ]
  }
];
