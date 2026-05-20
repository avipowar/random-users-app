const BASE_URL = "https://api.freeapi.app/api/v1/public/randomusers";

export async function getRandomUsers() {
  try {
    const response = await fetch(BASE_URL);
    const data = await response.json();
    return data.data.data;

  } catch (error) {
    console.log("Error fetching users:", error);
    return [];
  }
}