// 1.}
const likes = [ "กิน", "นอน", "หาไรทำ"];
const list = document.querySelector("#likes");
for (const like of likes) {
    const li = document. createElement ("li");
    li.textContent = like;
    list.append(li);
}
console. log("รายการ:", list.children.length);


// 2.)
const greetings = [
    "สวัสดี ชาวโลก",
    "ยินดีที่ได้เจอ",
    "Sawasdee khon thai"
];

let index = 0;
const greeting = document.querySelector("#greeting");
const greetButton = document.querySelector("#greetButton");

greetButton.addEventListener("click", function() {
    index = index + 1;
    if (index === greetings.length) {
        index = 0;
    }
    greeting.textContent = greetings[index];
    console.log("index", index);    
}); 

// 3.)
const card = document.querySelector("#card");
const themeButton = document.querySelector("#themeButton");
themeButton.addEventListener("click", function()    {
    card.classList.toggle("night");
});