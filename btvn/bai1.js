const player = {
    name : "Ronaldo",
    position :"ForWard", 
    age : 42 , 
    goals : 10 , 
    assists : 7 , 
}; 

function showPlayerInfo(player){
    for(index in player){
        console.log(index ,":",player[index]);
        
        
    }
    console.log(`Tổng số đóng góp ${player.goals+player.assists}`);
}
showPlayerInfo(player); 