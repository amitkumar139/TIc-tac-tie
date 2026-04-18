let boxs=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let newgame=document.querySelector("#new-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO=true;

const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetgame = () =>{
     turnO=true;
     enableBoxs();
  msgcontainer.classList.add("hide");
 
}

boxs.forEach((box)=>{
    box.addEventListener("click" ,() =>{
 console.log("clicked btn");
  if(turnO){
    box.innerText="O";
     box.style.color="blue";
    turnO=false;
  }else{
    box.innerText="X";
    box.style.color="red";
    turnO=true;
  }
  box.disabled=true;
  checkwinner();
    });
});

const disableBoxs=() =>{
    for(let box of boxs){
        box.disabled=true;
    }
}
const enableBoxs=() =>{
    for(let box of boxs){
        box.disabled=false;
        box.innerText="";
    }
}
 const showWinner =(winner)=>{
    msg.innerText=`Congratulation  , Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableBoxs();
 }

const checkwinner= ()=>{
   for( let pattern of winpatterns){

   let pos1=boxs[pattern[0]].innerText
   let pos2=boxs[pattern[1]].innerText
   let pos3=boxs[pattern[2]].innerText

   if(pos1 != "" && pos2 !="" && pos3!=""){

    if(pos1===pos2 && pos2===pos3){
        console.log("your are winner",pos1);
        showWinner(pos1);
    }

   }
}
}

newgame.addEventListener("click",resetgame);
resetBtn.addEventListener("click",resetgame);
