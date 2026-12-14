const send = new URLSearchParams(window.location.search);
const currenID = send.get("id");//toma el valor de id del buscador
const buttonBio = document.getElementById("read-more"); //boton readmore

const artistAlbums = albumsdata[currenID]; //toma el valor del array de los albumes
const information = artistData[currenID];//toma el valor del array de artistas

if (artistAlbums){
    const artistAlbumes = Object.entries(albumsdata)
    .filter(([id,album]) => album.artist == artistAlbums.artist)
    //toma los valores del array y los filtra
//solo tomando el valor de artist como valor a filtrar,que es lo unico que conecta la informacion de los albumes
    .sort((a,b) => Number(b[1].Year) - Number(a[1].Year))
    //el sistema funciona con una comparacion con el valor de los anos,si la resta de los anos es negativa entonces a va antes que b


const containerAlbums = document.getElementById("actual-container");//toma el container vacio del html

containerAlbums.innerHTML = artistAlbumes.map(([id,album]) => `
<a href="albums.html?id=${id}" class="album-link">
    <div class="album-carta"> 
      <img src="${album.cover}" alt="${album.title}" id="img-holder">
      <h3 id="name-holder">${album.title}</h3>
      <div class="extra">
        <h5>Album</h5>
        <h5>•</h5>
        <h5 id="album-year">${album.Year}</h5>
      </div>
    </div>
  </a>

`
).join(""); //inserta esa nueva estructura html dependiendo de los albumes y el id
}



if(artistAlbums){ //pone la informacion extra de los artistas
                  //toma el id del artista y rellena la informacion
  document.getElementById("artist-link").href = artistAlbums.artistUrl;
  document.getElementById("born").textContent = artistAlbums.born;
  document.getElementById("origin").textContent = artistAlbums.origin;
  document.getElementById("socials").href = artistAlbums.socials;
  document.getElementById("socials").textContent = artistAlbums.socials;
}

//esta seccion es sobre el container de la descripcion
 const readMoreContainer = document.querySelector(".read-more-container");
 const quitarButon = document.getElementById("eki");
 const blurEffect = document.getElementById("shadow-background"); //blur effect

buttonBio.addEventListener("click",(Event) =>{//cuando read more is clicked aparece el bio container
 Event.stopPropagation(); //evita que la informacion llegue a document y permite que funcione la verificacion de abajo
  blurEffect.style.display = "flex";
 readMoreContainer.style.display = "flex"

  if(artistAlbums){//cuando se cumple el id llama el nombre y la descripcion
    document.getElementById("name-artist").textContent = artistAlbums.artist;
    document.getElementById("readmore-description").textContent = artistAlbums.description;
  }
})

quitarButon.addEventListener("click",() =>{
  blurEffect.style.display = "none"
    readMoreContainer.style.display = "none"
    
})  //toma el x boton y si es clickeado desaparece el Bio container

  
document.addEventListener("click",(Event) =>{ //verificacion,si es clickeado afuera del container desaparece
      const topao =
      readMoreContainer.contains(Event.target)
      ;

      if(!topao){
        readMoreContainer.style.display = "none"
        blurEffect.style.display = "none"
      }
 })