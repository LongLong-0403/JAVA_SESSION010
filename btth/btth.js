let squad = [
    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
    { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
    { id: 3, name: "Le Van C", goals: 0, position: "DF" },
    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
    { id: 5, name: "Dang Van E", goals: 0, position: "GK" }
];

let choice;
do {
    choice = +prompt(`--- FOOTBALL MANAGER PRO ---
1. Xem đội hình
2. Thêm cầu thủ
3. Tìm kiếm (theo ID)
4. Cập nhật bàn thắng
5. Xóa cầu thủ (Chuyển nhượng)
0. Thoát
nhập lựa chọn của bạn`);

    switch (choice) {
        case 0:
            alert("Bạn đã thoát chương trình!");
            break;
        case 1:
            displayStudents(squad);
            break;
        case 2:
            createPlayer();
            break;
        case 3:
            findPlayer();
            break;
        case 4:
            updateGoals();
            break;
        case 5: 
            deletePlayer(); 
            break ;
        default:
            break;
    }
} while (choice != 0);

function displayStudents(squad) {
    squad.forEach(player => console.log(player)
    );
};

function createPlayer() {
    let newPlayer = {
        id: Number(squad.length + 1),
        name: prompt("Nhập tên cầu thủ muốn thêm:"),
        goals: +prompt("Nhập số bàn thắng"),
        position: prompt("Nhập vị trí"),
    }
    squad.push(newPlayer);
    displayStudents(squad);

}

function findPlayer() {
    let findIdPlayer = +prompt("Nhập id cầu thủ cần tìm");
    let findPlayers = squad.find(player => player.id == findIdPlayer);
    if (findPlayers) {
        console.log(findPlayers);

    } else {
        console.log("Không tìm thấy cầu thủ");
    }
}

function updateGoals() {
    let enterIdPlayerNewGoals = +prompt("Nhập id cầu thủ vừa ghi bàn");
    let goals = +prompt("nhập số bàn thắng ghi thêm");
    let findPlayerNewGoals = squad.find(player => player.id == enterIdPlayerNewGoals);
    if (findPlayerNewGoals) {
        findPlayerNewGoals.goals += goals;
        alert("cập nhật thành công!!");
        console.log(findPlayerNewGoals);


    } else {
        console.log("Không tìm thấy cầu thủ");

    }
}

function deletePlayer(){
    let findIdPlayerOut = +prompt("Nhập id cầu thủ muốn chuyển nhượng"); 
    let findIndexPlayer = squad.findIndex(player => player.id == findIdPlayerOut); 
    if(findIndexPlayer == -1){
        alert("Không tìm thấy cầu thủ"); 
    }else{
        squad.splice(findIndexPlayer,1); 
        alert("xóa thành công"); 
        displayStudents(squad);
    }
}