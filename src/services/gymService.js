import { gyms } from "../data/gyms.js";

export async function getGyms() {
  return gyms;
}

export async function getGymById(id) {
  return gyms.find(gym => gym.id === id);
}

export async function getTrainers(gymId) {
  const gym = gyms.find(g => g.id === gymId);
  return gym ? gym.trainers : [];
}

export async function getMachines(gymId) {
  const gym = gyms.find(g => g.id === gymId);
  return gym ? gym.machines : [];
}

export async function getGymReviews(gymId) {
  const gym = gyms.find(g => g.id === gymId);
  return gym ? gym.reviews : [];
}
