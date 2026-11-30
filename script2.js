let toBox = document.querySelector(".to");
let msgBox = document.querySelector(".message");
let fromBox = document.querySelector(".from");

toBox.innerHTML = localStorage.getItem("toName");
msgBox.innerHTML = localStorage.getItem("wishMsg");
fromBox.innerHTML = localStorage.getItem("fromName");
