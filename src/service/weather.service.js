// https://api.openweathermap.org/data/4.0/onecall/current?lat={lat}&lon={lon}&appid={API key}

import axios from "axios";

const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const APP_ID = "1047698e89c832237151944d4bc4ce28";

export async function getWeatherData(cityName) {
  const response = await axios.get(`${API_URL}?q=${cityName}&appid=${APP_ID}`);
  return response.data;
}
