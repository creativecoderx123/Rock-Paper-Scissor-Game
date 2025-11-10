let userscore=0;
let compScore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg")
const userScorepara=document.querySelector("#user-score");
const compScorepara=document.querySelector("#comp-score")
const generateCompChoice=(computrechoice)=>{
const options=["rock","paper","scissors"];
const randomIdx=Math.floor(Math.random()*3);
return options[randomIdx]
};
const drawGame=()=>{
      msg.innerText="game draw. Play again";
        msg.style.backgroundColor="#081b31"
}
const showWinner=(userwin,userchoice,compchoice)=>{
if(userwin){
    userscore++;
    userScorepara.innerText=userscore;
    msg.innerText=`you winn! ${userchoice} beats ${compchoice}`
    msg.style.backgroundColor="green"
}else{
    compScore++;
    compScorepara.innerText=compScore;
      msg.innerText=`you lose. ${compchoice} beats ${userchoice}`;
        msg.style.backgroundColor="red"
}
}
const playGame=(userchoice)=>{
//Generate computre choice
const compchoice=generateCompChoice();
if(userchoice===compchoice){
    //Draw Game
    drawGame()
}else{
    let userwin=true;
    if(userchoice==="rock"){
      userwin= compchoice==="paper"? false:true;
    }else if(userchoice==="paper"){
          userwin=  compchoice==="scissors"?false:true;
        }else{
          userwin= compchoice==="rock"?false:true;
        }
        showWinner(userwin,userchoice,compchoice)
    }
}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id")
        playGame(userchoice)
    });
})