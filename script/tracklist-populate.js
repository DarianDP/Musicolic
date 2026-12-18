const backgroundColor = document.getElementById("tracks-background")//background of tracks
const showPa = document.getElementById("expand")//buton of show more


const tracksHome = document.getElementById("tracks-here");//this is to make the tracklist appear 
if(tracksHome){
    if(albumWindow.tracklist && albumWindow.tracklist.length > 0){//si hay un tracklist y es mayor que cero se ejecuta
        tracksHome.innerHTML = albumWindow.tracklist.map(track =>
            `<li class="track-row">
                    <span class="track-num">${track.number}</span>
                    <div class="help-boki">
                    <span class="track-title">${track.title}</span>
                    <span class="track-duration">${track.duration}</span>
                    </div>
                </li>`
        ).join("")
        
    }else {
        tracksHome.innerHTML = `<li class="track-row" id="soon-bro">Tracklist not available yet.</li>`;
         backgroundColor.classList.replace('show','Noshow');
        showPa.style.display = "none"
    }
}

//this is the button of show more of the tracklist
showPa.addEventListener("click",() =>{
    backgroundColor.classList.replace('show','Noshow');
    showPa.style.display = "none"
})

//these part is to count the number of tracks and display it
const trackPopulate = document.getElementById("tracks-cantidad") 

trackPopulate.textContent = `${albumWindow.tracklist.length} tracks`;//toma el largo de tracklist y lo ensena junto a tracks