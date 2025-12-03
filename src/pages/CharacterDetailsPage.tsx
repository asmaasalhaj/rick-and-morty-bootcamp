
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getCharacter } from "../api/rickAndMorty";
import type { Character } from "../types/rickAndMorty";
import styles from "./CharacterDetailsPage.module.css";

async function getEpisodeNames(episodeUrls: string[]) {
  const requests = episodeUrls.map((url) => fetch(url).then(res => res.json()));
  const episodes = await Promise.all(requests);
  return episodes.map(ep => ep.name);
}

export default function CharacterDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: character, isLoading, isError } = useQuery({
    queryKey: ["character", id],
    queryFn: () => getCharacter(Number(id)),
  });

  const { data: episodeNames, isLoading: episodesLoading } = useQuery({
    queryKey: ["episodes", character?.episode],
    queryFn: () => getEpisodeNames(character?.episode || []),
    enabled: !!character,
  });

  if (isLoading) return <div className={styles.loading}>Loading character...</div>;
  if (isError) return <div className={styles.error}>Error fetching character</div>;
  if (episodesLoading) return <div className={styles.loading}>Loading episodes...</div>;

  const statusColor = character.status === "Alive" ? "#00ff88" :
                      character.status === "Dead" ? "#ff4d4d" : "#aaaaaa";

  return (
    <div className={styles.pageContainer}>
      <button onClick={() => navigate(-1)} className={styles.backButton}>
        ← Back
      </button>

      <div className={styles.characterCard}>
        <img
          src={character.image}
          alt={character.name}
          className={styles.characterImage}
        />
        <h1>{character.name}</h1>
        <p>Status: <span style={{ color: statusColor, fontWeight: 700 }}>{character.status}</span></p>
        <p>Species: {character.species}</p>
        <p>Gender: {character.gender}</p>
        {character.type && <p>Type: {character.type}</p>}
      </div>

      <h2>Episodes</h2>
      <div className={styles.episodesGrid}>
        {episodeNames?.map((name, index) => (
          <div key={index} className={styles.episodeCard}>
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}
