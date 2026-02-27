const players = [
  { name: "Messi", years: 18, salary: 100 },
  { name: "Ronaldo", years: 20, salary: 95 },
  { name: "Neymar", years: 12, salary: 90 },
  { name: "Mbappe", years: 7, salary: 85 },
  { name: "Haaland", years: 5, salary: 80 },
  { name: "Modric", years: 22, salary: 70 },
  { name: "Benzema", years: 19, salary: 75 },
];
function analyzeSalary(minYears, teamPlayers){
    let totalSalary = teamPlayers.filter(player =>player.years>=minYears).reduce((acc,el)=>{
        return acc+el.salary ; 
        },0); 
        console.log(`Tổng lương:${totalSalary}`);
        
        let highestPaid = teamPlayers.reduce((max,player)=>player.salary > max.salary ? player : max); 
        console.log(`cầu thủ có lương cao nhất name :${highestPaid.name},salary:${highestPaid.salary}`);

        let lowestPaid = teamPlayers.reduce((min,player)=>player.salary < min.salary ? player : min);
         console.log(`cầu thủ có lương thấp nhất name :${lowestPaid.name},salary:${lowestPaid.salary}`);
}
analyzeSalary(30,players); 