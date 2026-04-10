/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

/* MOST SEARCHED BOOKS */

const popularBooks = [

{title:"Atomic Habits", author:"James Clear"},
{title:"1984", author:"George Orwell"},
{title:"The Hobbit", author:"J.R.R Tolkien"},
{title:"Rich Dad Poor Dad", author:"Robert Kiyosaki"},
{title:"The Alchemist", author:"Paulo Coelho"}

];

function loadPopularBooks(){

const container = document.querySelector(".book-grid");

if(!container) return;

container.innerHTML = "";

popularBooks.forEach(book=>{

const card = document.createElement("div");

card.classList.add("book-card");

card.innerHTML = `
<h3>${book.title}</h3>
<p>${book.author}</p>
`;

container.appendChild(card);

});

}

loadPopularBooks();



/* SEARCH */

const searchBtn = document.querySelector(".search-box button");

if(searchBtn){

searchBtn.addEventListener("click", ()=>{

let input = document.querySelector(".search-box input").value;

if(input===""){

alert("Please enter a book title");

return;

}

alert("Searching for: " + input + "\nDatabase not connected yet.");

});

}



/* ADVANCED SEARCH */

const advancedBtn = document.querySelector(".search-btn");

if(advancedBtn){

advancedBtn.addEventListener("click", ()=>{

alert("Advanced search will work once a database is connected.");

});

}



/* FORUM POST */

function postForum(){

const input = document.getElementById("forumInput");

const container = document.querySelector(".forum-container");

if(!input || input.value==="") return;

const post = document.createElement("div");

post.classList.add("forum-post");

post.innerHTML = `
<h3>New Discussion</h3>
<p>${input.value}</p>
<span>Posted just now</span>
`;

container.appendChild(post);

input.value="";

}


