let author=document.getElementById("author");
let quote=document.getElementById("quote");
let random=document.getElementById("random-quote");
let category=document.getElementById("category");
let share=document.getElementById("share");
let firstCategory=document.createElement("span");
let secondCategory=document.createElement("span");
let header=document.createElement("h1");
author.appendChild(header);
firstCategory.classList.add("category-style");
secondCategory.classList.add("category-style");
category.appendChild(firstCategory);
category.appendChild(secondCategory);

function capitalizeWords(str) {
    return str.replace(/\b\w/g, char => char.toUpperCase());
}

const getQuote= async ()=>{
    try{
    const response = await fetch(  "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/3-javascript/challenges/group_1/data/random-quotes.json"
);
const data=await response.json();
console.log(data);
let randomNumber=Math.floor(Math.random()*(data.length));
let quoteData=data[randomNumber];
quote.innerHTML=`"${quoteData.quote}"`;
header.innerHTML=quoteData.author;
firstCategory.innerHTML=capitalizeWords(quoteData.tags[0]);
secondCategory.innerHTML=capitalizeWords(quoteData.tags[1]);

}
    catch(error){
        console.log("error");
    }   

}
document.onload=getQuote();
random.addEventListener("click",getQuote);
share.addEventListener("click", async ()=>{
try{
await navigator.clipboard.writeText(quote.innerText + " " + header.innerText);
alert("Quote copied to clipboard!");

}





catch(error){    console.log("Unable to copy to clipboard");
}}
)