let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg")

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


const genComputerChoice = () => {
    //rock , paper ,scissors
    const options = ["rock" , "paper" , "scissors"];
    const randIdx = Math.floor(Math.random() *3);
    return options[randIdx];
}

const drawGame = () =>{
    msg.innerText = `Game was Draw! ${compChoice} = ${userChoice}`;
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin , userChoice , compChoice) =>{
    if (userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win ! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
        

    }
        else {
            compScore++;
            compScorePara.innerText = compScore;
            msg.innerText = `You Lost !  ${compChoice} beats ${userChoice} `;
            msg.style.backgroundColor = "red";

        }
}

const playGame = (userChoice) =>{
    const compChoice = genComputerChoice();
    console.log("Comp Choice:" , compChoice);

    if (userChoice === compChoice){
        //Drawgame
        drawGame();
    }
    else{
        let userWin = true;
        if (userChoice === "rock"){
            //scissors , paper
            userWin = compChoice === 'paper' ? false : true ;
        }else if (userChoice === "paper"){
            //rock , scissors
            userWin = compChoice === "scissors" ? false : true;

        }else{
            //rock , paper
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin  , userChoice , compChoice);
    }
}



choices.forEach((choice) =>{
    
    choice.addEventListener("click" , () =>{
        const userChoice = choice.getAttribute("id");
        console.log("User Choice:" , userChoice);
        playGame(userChoice);
    }) 
} )