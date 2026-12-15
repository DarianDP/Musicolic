const parametrosURL = new URLSearchParams(window.location.search);
const idSearch = parametrosURL.get("id");

const albumInformation= albumsdata[idSearch];
const reviewInformation = reviewdata[idSearch];

const sancocho = albumInformation[reviewInformation.albumId];

