
       document.addEventListener("click",(r) =>{
        const card = r.target.closest(".album-header");
        if(!card) return;

        const id = card.getAttribute("materia-id");
        if(id !== null){
            window.location.href = `artist.html?id=${id}`;
        }
    })