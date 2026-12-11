// A produção conserva as chaves antigas. O modo de homologação não migra nem lê dados delas.
export const modoSanta = () => import.meta.env.MODE === "santa";

export function chavePersistencia(chave: string): string {
  return modoSanta() ? `homologacao-santa:${chave}` : chave;
}
