// Create gameboard and render function


const Gameboard = (() => {
    let gameboard = ["","","","","","","","",""]
    const render = () => {
        boardHTML = ""
        gameboard.forEach((square,index) => {
            boardHTML += `<div class="square" id="square-${index}">${square}</div>`
           
        })  
        document.querySelector("#gameboard").innerHTML = boardHTML 
        const squares = document.querySelectorAll(".square")
        squares.forEach((square) => {
            square.addEventListener("click", Game.displayController)
        })   
    }      
    const setMarker = (index, value) => {
        gameboard[index] = value
        render()
    }
      const getGameboard = () => gameboard;
      
       
    return {
        render,
        getGameboard,
        setMarker
    }

})();

const createPlayer = (name, mark) => {
    return {
        name,
        mark
    }
}

const Game = (() => {
    let players = [];
    let currentPlayerIndex;
    let GameOver;
    const start = () => {
        players = [
            createPlayer("Player X","X"),
            createPlayer("Player O","O")
        ]
        currentPlayerIndex = 0
        Gameboard.render()
    }
    gameText = document.querySelector(".gametext")
    const displayController = (e) => {
        let index = parseInt(e.target.id.split("-")[1])        
        if(Gameboard.getGameboard()[index] !== "")
        return;

        Gameboard.setMarker(index , players[currentPlayerIndex].mark)
        if (currentPlayerIndex === 0){
            gameText.innerHTML = `O Turn`
        } else 
        gameText.innerHTML = "X Turn"

        if (checkWinner(Gameboard.getGameboard(), players[currentPlayerIndex].mark)) {
            GameOver = true;
            gameText.innerHTML = `${players[currentPlayerIndex].name} Won!`
            restart()
        } 
        currentPlayerIndex = currentPlayerIndex === 0 ? 1 : 0  
    }

    const restart = () => {
        for (let i = 0; i < 9; i++) {
            Gameboard.setMarker(i,"")
        }
        Gameboard.render()
    }
   const checkWinner = (pattern) => {
        const winningPatterns = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1 ,4, 7], [2 ,5, 8], [2, 4, 6], [0, 4, 8]]
    for (let i = 0; i < winningPatterns.length; i++){
        const [a, b, c] = winningPatterns[i];
        if (pattern[a] && pattern[a] === pattern[b] && pattern[a] === pattern[c]){
            return true
        } 
    } return false
   }

    return {
        start,
        displayController,
        restart,
        checkWinner,
        
    }
})();
//Function for user input

//function to check winner

//function to reset game

const startBtn = document.querySelector("#startBtn")

startBtn.addEventListener("click", () => {
    Game.start()
    Game.restart()
    gameText.innerHTML = "X turn"
    startBtn.style.display = "none"

})

const restartBtn = document.querySelector("#restartBtn")

restartBtn.addEventListener("click" ,() => {
    Game.restart()
})

const displayRestart = () => {
if(restartBtn.computedStyleMap.display === "none"){}
}

// Old Check winner function
// const checkWinner = (pattern) => {
//     const winningPatterns = [[0, 1, 2] [3, 4, 5] [6, 7, 8]
//                              [0, 3, 6] [1 ,4, 7] [2 ,5, 8]
//                              [2, 4, 6] [0, 4, 8]]
//     for (let i = 0; i < checkWinner.length; i++){
//         const [a, b, c] = winningPatterns[i];
//         if (pattern[a] !== "" && pattern[a] === pattern[b] && pattern[b] === pattern[c])
//             GameOver = true
//             alert("woot you won nations")
//     }
//     return false;
// }