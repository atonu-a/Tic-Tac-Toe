let boxes = document.querySelectorAll(".box");
let resetGame = document.querySelector("#reset-btn");
let newGame = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".winner-container");
let msg = document.querySelector("#msg");
let turn0 = true; //player x, 0
let count = 0;

let winning = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];


// Main game function
boxes.forEach((box) =>{
    box.addEventListener("click" , () =>{
      count++;
      
        if (turn0) {
          box.innerText = "O";
          turn0 = false;

        } else {
          box.innerText = "X";
          turn0 = true;
        }
        box.disabled = true;  
        
        let isWinner = checkWinner();
        if(count===9 && !isWinner){
          draw();
        }
        
        
    });
    
    
});

// enable function
const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText="";
  }
};



// disable function
const disableBoxes = () =>{
  for(let box of boxes){
    box.disabled = true;
  };
  
};


// Winner function
const showWinner = (winner)=>{

  msg.innerHTML = `Congratulations!<br><span> ${winner} is winner</span>`;
  msgContainer.classList.add("bg-[url(/assets/download.webp)]");
  msgContainer.classList.remove("hidden");
  msgContainer.classList.add("flex");
  disableBoxes();
};

const checkWinner = () => {
    for(let pattern of winning){
      let pos1Val = boxes[pattern[0]].innerText;
      let pos2Val = boxes[pattern[1]].innerText;
      let pos3Val = boxes[pattern[2]].innerText;
      if(pos1Val!= "" && pos2Val !="" && pos3Val!=""){
        if (pos1Val === pos2Val && pos2Val === pos3Val) {
          
          showWinner(pos1Val);
          return true;
        };
      };
      
    };
    return false;
    
};



// New Game
newGame.addEventListener("click" , ()=>{
  msgContainer.classList.remove("flex");
  msgContainer.classList.add("hidden");
  resetBtn();
});


// Reset Game
const resetBtn = () => {
  count= 0;
  turn0 = true;
  enableBoxes();
};

resetGame.addEventListener("click", resetBtn);

// Draw function
const draw = ()=>{
  msgContainer.classList.remove("hidden");
  msgContainer.classList.add("flex");
  msgContainer.classList.remove("bg-[url(/assets/download.webp)]");
  msgContainer.classList.add("bg-blue-600");
  msg.innerHTML = "Match Draw!<br>Click below to start a new game";
}

if(count==9){
  draw();
};