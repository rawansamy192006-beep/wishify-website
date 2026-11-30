let babyBtn1 = document.querySelector(".choose-card1");
let babyBtn2 = document.querySelector(".choose-card2");
let babyBtn3 = document.querySelector(".choose-card3");
let babyBtn4 = document.querySelector(".choose-card4");
let rsult = document.querySelector(".footer");

babyBtn1.addEventListener("click", function () {
  rsult.classList.add("show");
});
babyBtn2.addEventListener("click", function () {
  rsult.classList.add("show");
});
babyBtn3.addEventListener("click", function () {
  rsult.classList.add("show");
});
babyBtn4.addEventListener("click", function () {
  rsult.classList.add("show");
});

let input_from = document.querySelector(
  '.grad-form input[placeholder="From:"]',
);
let input_to = document.querySelector('.grad-form input[placeholder="To:"]');
let tit = document.querySelector(".grad-form textarea");
let btn = document.querySelector(".Send-Wish");

btn.addEventListener("click", function (e) {
  e.preventDefault();

  if (input_from.value === "" || input_to.value === "" || tit.value === "") {
    alert("please enter the form!");
  } else {
    localStorage.setItem("fromName", input_from.value);
    localStorage.setItem("toName", input_to.value);
    localStorage.setItem("wishMsg", tit.value);
    //  قولت لحضرتك عليها
    window.location.assign("index2.html");
  }
});
