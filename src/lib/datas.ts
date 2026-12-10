const meses: Record<string, number> = {
  janeiro: 0, fevereiro: 1, 'março': 2, abril: 3, maio: 4, junho: 5,
  julho: 6, agosto: 7, setembro: 8, outubro: 9, novembro: 10, dezembro: 11,
};

/** Converte "15 de junho de 2025" em número para ordenar. */
export const dataNum = (str: string) => {
  const [dia, mes, ano] = str.split(' de ');
  return new Date(Number(ano), meses[mes], Number(dia)).getTime();
};
