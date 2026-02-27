const players = [
    { name: "Messi", position: "Forward", age: 36, goals: 25, assists: 15, matches: 34, yellowCards: 2 },
    { name: "Ronaldo", position: "Forward", age: 39, goals: 30, assists: 10, matches: 38, yellowCards: 4 },
    { name: "Neymar", position: "Forward", age: 32, goals: 18, assists: 20, matches: 32, yellowCards: 3 },
    { name: "De Bruyne", position: "Midfielder", age: 33, goals: 8, assists: 25, matches: 35, yellowCards: 1 },
    { name: "Kante", position: "Midfielder", age: 33, goals: 2, assists: 5, matches: 30, yellowCards: 0 },
    { name: "Van Dijk", position: "Defender", age: 33, goals: 5, assists: 3, matches: 33, yellowCards: 2 },
    { name: "Allisson", position: "Goalkeeper", age: 31, goals: 0, assists: 1, matches: 37, yellowCards: 0 },
];


function generateRankingReport(minMatches, players) {
    const ranked = players
        .map((p, index) => ({ ...p, index }))
        .filter(p => p.matches >= minMatches)
        .map(p => {
            const performanceScore = +((p.goals + p.assists) / p.matches).toFixed(2);
            const efficiencyScore = +(performanceScore - (p.yellowCards / p.matches) * 10).toFixed(2);
            return { ...p, performanceScore, efficiencyScore };
        })
        .sort((a, b) =>
            b.efficiencyScore - a.efficiencyScore ||
            b.performanceScore - a.performanceScore ||
            b.goals - a.goals ||
            a.index - b.index
        );

    console.log("XẾP HẠNG ĐỘI BÓNG (từ minMatches trở lên)\n");

    ranked.forEach((p, i) => {
        console.log(
            `${i + 1}. ${p.name} - Efficiency: ${p.efficiencyScore} | Performance: ${p.performanceScore} | Goals: ${p.goals}\n`
        );
    });

    console.log("Tổng số cầu thủ xếp hạng:", ranked.length);
    console.log("Cầu thủ xuất sắc nhất:", ranked[0]?.name);

    const avgTop3 = ranked.slice(0, 3)
        .reduce((sum, p) => sum + p.efficiencyScore, 0) / Math.min(3, ranked.length);

    console.log("Trung bình efficiency top 3:", avgTop3.toFixed(2));
}
generateRankingReport(30, players);