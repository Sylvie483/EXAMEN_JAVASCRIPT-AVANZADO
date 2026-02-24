    // parte dinámica de noticias con archivo news.json//

    const DatosJson = document.getElementById('newsJson');
    
    fetch('./DATA/news.json')

  .then(response => response.json())
  .then(data => {
    console.log (data)
       
    const disneyland = data.Disneyland.principales_novedades_2026;
    const paris = data.Paris.principales_eventos_2026;
   
    // Noticias de Disneyland//
   DatosJson.innerHTML += `<h6>DISNEY</h6>`;
    disneyland.forEach(noticia => {
      DatosJson.innerHTML += `<p>${noticia}</p>`;
    });

    // Eventos de París//
    DatosJson.innerHTML += `<h6>PARÍS</h6>`;
    paris.forEach(evento => {
      DatosJson.innerHTML += `<p>${evento}</p>`;
    });
  })
   