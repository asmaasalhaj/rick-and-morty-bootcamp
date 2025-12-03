import type { CharactersResponse, Character } from "../types/rickAndMorty";

const BASE_URL = "https://rickandmortyapi.com/api";

export async function getCharacters(name: string = ""): Promise<CharactersResponse> {
  try {
    const res = await fetch(`${BASE_URL}/character/?name=${name}`);
    if (!res.ok) {
      return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] };
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error fetching characters:", error);
    return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] };
  }
}

export async function getCharacter(id: number): Promise<Character> {
  const res = await fetch(`${BASE_URL}/character/${id}`);
  if (!res.ok) throw new Error("Failed to fetch character");
  return res.json();
}
