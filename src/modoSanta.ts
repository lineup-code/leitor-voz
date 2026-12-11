// A produção conserva as chaves antigas. O modo de homologação não migra nem lê dados delas.
export const modoSanta = () => import.meta.env.MODE === "santa";

// Apenas o laboratório pode ativar este modo por URL no build público.
export function modoSantaLaboratorio(busca: string): boolean {
  return modoSanta() || new URLSearchParams(busca).get("modo") === "santa";
}

export function chavePersistencia(chave: string, santa = modoSanta()): string {
  return santa ? `homologacao-santa:${chave}` : chave;
}
