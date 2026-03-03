const noticias = [
  {
    id: 1,
    titulo: 'BLABLA',
    resumen: 'blablablab',
    link: 'www.google.com',
  },
];

noticias.forEach((noticia) => {
  const article = `
  <article class="border rounded-2 p-4 my-4 shadow">
    <h2>${noticia.titulo}</h2>
    <p>${noticia.resumen}</p>
    <a href="${noticia.link}">Ver más</a>
  </article>
  `;

  const divReferencia = document.getElementById('elId');
  console.log(divReferencia);
  divReferencia.innerHTML += article;
});
