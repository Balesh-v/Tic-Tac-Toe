const boxes = document.querySelectorAll('.box')
const reset = document.querySelector('#btn')
const container = document.querySelector('.meg-container')
const meged = document.querySelector('#meg')
const newbtn = document.querySelector('#new-btn')

let turnO = true;
let draw = false

const winpatterns = [
    [0 , 1, 2],
    [0 , 3, 6], 
    [0 , 4, 8],
    [1 , 4, 7],
    [2 , 5, 8],
    [2 , 4, 6],
    [3 , 4, 5],
    [6 , 7, 8]
]

const resetgame = () => {
    turnO = true
    enabledbtn()
    container.classList.add('hide')
}

boxes.forEach((box) =>{
    box.addEventListener('click' , ()=>{
        if(turnO){
            box.innerHTML = 'O'
            turnO = false
        }else{
            box.innerHTML = 'X'
            turnO = true
        }
        box.disabled = true
        checkwin()
        

    })
})

const disabledbtn = () =>{
    for(box of boxes){
        box.disabled = true
    }
}

const enabledbtn = () =>{
    for(box of boxes){
        box.disabled = false
        box.innerText = ''
    }
}

const showwinner = (winner) =>{
    meged.innerText =` Winner is ${winner} `
    container.classList.remove('hide')
    disabledbtn()
}

const checkwin = () => {
   for( let pattern of winpatterns){
    let pos1val = boxes[pattern[0]].innerText
    let pos2val = boxes[pattern[1]].innerText
    let pos3val = boxes[pattern[2]].innerText

    if(pos1val != ""  && pos2val != "" && pos3val != ""){
     if(pos1val === pos2val && pos2val === pos3val){
         showwinner(pos1val) 
     }
    }
   }


}



newbtn.addEventListener('click' , resetgame)
reset.addEventListener('click' , resetgame)