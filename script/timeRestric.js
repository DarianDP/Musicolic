
//system to prevent that user can select future dates
const date = document.getElementById("time-selector");

const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2,"0");
const day = String(today.getDate()).padStart(2, '0');

date.max = `${year}-${month}-${day}`;