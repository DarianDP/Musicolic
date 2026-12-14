const send = new URLSearchParams(window.location.search);
const currenID = send.get("id");
//toma el valor de id del buscador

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
).join("");
}



if(artistAlbums){
  document.getElementById("artist-link").href = artistAlbums.artistUrl;
  document.getElementById("born").textContent = artistAlbums.born;
  document.getElementById("origin").textContent = artistAlbums.origin;
  document.getElementById("socials").href = artistAlbums.socials;
  document.getElementById("socials").textContent = artistAlbums.socials;
}
