const player = {
  name: "De Bruyne",
  position: "Midfielder",
  goals: 8,
  assists: 25,
  matchesPlayed: 35,
};
function addPerformanceScore(player){
    let performance = (player.goals + player.assists)/player.matchesPlayed ; 
    player.performancePerMatch = Number(performance.toFixed(2)); 
     
}
function displayPlayer(player){
    for(index in player){
        console.log(index ,":",player[index]);
        
        
    }
}

addPerformanceScore(player);

 
if(player.performancePerMatch >=1){
    player.isKeyPlayer = true ; 
    displayPlayer(player); 
}else{
    player.isKeyPlayer = false ; 
    displayPlayer(player); 
}