const fromSelect = document.querySelector("#from-country");
const toSelect = document.querySelector("#to-country");

const options = countries.map(function (c) { 
    return `<option value=${c.name}">${c.name}</option>`;
}).join("");

const start = `<option value="">Choose</option>`;
const end = `<option value="other">Other or not listed</option>`;

fromSelect.innerHTML = start + options + end;
toSelect.innerHTML = start + options + end;
