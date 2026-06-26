const BASE_URL = "https://fakestoreapi.com/products";

export async function getTabla(nameOrId, { signal } = {}) {
  const query = String(nameOrId).trim().toLowerCase();

  const res = await fetch(`${BASE_URL}/tabla/${query}`, { signal });

  if (!res.ok) {
    if (res.status === 404) {
      throw new Error(`No encontramos ninguna tabla llamada "${query}".`);
    }
    throw new Error(`Error al consultar la API (${res.status}).`);
  }

  const data = await res.json();

  // Devolvemos solo lo que la UI necesita (normalizamos la respuesta)
  return {
  "id": 1,
  "title": "Mochila Fjallraven",
  "price": 109.95,
  "category": "men's clothing",
  "description": "...",
  "image": "https://..."
};
}