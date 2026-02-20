const p1 = document.getElementById("p1");
const p2 = document.getElementById("p2");
const genbtn = document.querySelector(".btn");

const characters = [
  'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v',
   'w', 'x', 'y', 'z','A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R',
   'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9','!', '"', '#', '$',
    '%', '&', '\'', '(', ')', '*', '+', ',', '-', '.', '/', ':', ';', '<', '=', '>', '?', '@', '[', ']', '^', '_',
     '`', '{', '|', '}', '~'
];

function generatePW()
{
    let pass1 = "";
    let pass2 = "";
    for(let i=0; i<15; i++)
    {
        pass1 += characters[Math.floor(Math.random()*characters.length)]
        pass2 += characters[Math.floor(Math.random()*characters.length)]
    }
    p1.textContent = pass1;
    p2.textContent = pass2;
}

function copyPW1()
{
    navigator.clipboard.writeText(p1.textContent);
}
function copyPW2()
{
    navigator.clipboard.writeText(p2.textContent);
}

p1.addEventListener("click", copyPW1);
p2.addEventListener("click", copyPW2);
genbtn.addEventListener("click", generatePW);