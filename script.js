const currentPlayer = document.querySelector('.current-player');

let selected;
let player = 'X';
currentPlayer.textContent = `Vez do jogador: ${player}`;

let positions = [
    [1,2,3],
    [4,5,6],
    [7,8,9],
    [1,4,7],
    [2,5,8],
    [3,6,9],
    [1,5,9],
    [3,5,7]
];

function iniciar(){
    selected=[];

    currentPlayer.innerHTML = 'Jogador da vez:' + player;
    document.querySelectorAll(".game button").forEach((item) => {
        item.innerHTML = "";
        item.addEventListener('click', newMove);
    });
};

iniciar();

function newMove(e){
    const index = e.target.getAttribute('data-i');
    e.target.innerHTML = player;
    e.target.removeEventListener('click', newMove);
    selected[index] = player;

    setTimeout(() => {
        check();
    }, [100]);

    player = player === "X" ? "O" : "X";
    currentPlayer.innerHTML = 'Jogador da vez:' + player;
}

function check(){
    let PlayerLastMove = player === "X" ? "O" : "X";
    const items = selected
        .map((item,i) => [item,i])
        .filter((item) => item[0] === PlayerLastMove)
        .map((item) => item[1]);
   
        for(const pos of positions){
            if(pos.every((item) => items.includes(item))){
                alert(`O jogador ${PlayerLastMove} venceu!`);
                iniciar();
                return;
            }
         }
       if(selected.filter((item) => item).length === 9){
            alert('Deu velha!');    
       }
}
