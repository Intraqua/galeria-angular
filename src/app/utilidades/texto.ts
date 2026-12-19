// Pasa un texto a minúsculas y le quita las tildes, para poder comparar
// «huracan» con «Huracán». normalize('NFD') separa la letra de su tilde
// y la primera expresión regular borra las tildes sueltas. La segunda deja
// un solo espacio entre palabras.
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}
