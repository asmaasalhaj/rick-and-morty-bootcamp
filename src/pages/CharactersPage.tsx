
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCharacters } from "../api/rickAndMorty";
import type { Character } from "../types/rickAndMorty";
import { Link } from "react-router-dom";
import styles from "./CharactersPage.module.css";

export default function CharactersPage() {
  const [search, setSearch] = useState("");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["characters", search],
    queryFn: () => getCharacters(search),
  });

  if (isLoading) return <div>Loading characters...</div>;
  if (isError) return <div>Error fetching characters</div>;

  return (
    <div className={styles.container}>
      <h1>Rick and Morty Characters</h1>

      {/* صندوق البحث */}
      <input
        type="text"
        placeholder="Search characters..."
        className={styles.searchInput}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* شبكة الكروت */}
      <div className={styles.grid}>
        {data?.results.length === 0 && (
          <div className={styles.noResults}>
            🔍 No characters found.
          </div>
        )}
        {data?.results.map((character: Character) => (
          <Link
            key={character.id}
            to={`/character/${character.id}`}
            className={`${styles.card} ${character.status.toLowerCase()}`}
          >
            <img src={character.image} alt={character.name} />
            <h3>{character.name}</h3>
            <p>{character.status}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
