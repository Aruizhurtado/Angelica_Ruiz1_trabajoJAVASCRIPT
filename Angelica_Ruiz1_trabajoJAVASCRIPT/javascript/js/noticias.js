
//seccion de noticias
//cargar noticias desde un archivo JSON y mostrarlas en la página

    const contenedor1 = document.getElementById('contenedor1');

    fetch("../data/noticias.json")
        .then(response => response.json())
        .then(data => {
           
            data.forEach(noticia => {
                const div = document.createElement('div');
                div.className = 'noticia';
                div.innerHTML += `
                                        <img src="${noticia.imagen}" alt="Imagen de la noticia" class="imagen">
                                         <h3>${noticia.titulo}</h3>
                                         <P>${noticia.descripcion}</P><br>
                                         <P><strong>${noticia.autor}</P>
                                         <P><strong>${noticia.fecha}</P>
                                         <P><strong>${noticia.categoria}</P>`

              contenedor1.appendChild(div);          
                                         
            });
            
        })
    

    
       
       
       
   

     
