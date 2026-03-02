let warriors = [
    { id: "W001", name: "Musashi", class: "Samurai", attack: 85, defense: 60 },
    { id: "W002", name: "Ragnar", class: "Viking", attack: 92, defense: 70 },
    { id: "W003", name: "Spartacus", class: "Gladiator", attack: 80, defense: 65 },
    { id: "W004", name: "Lancelot", class: "Knight", attack: 75, defense: 85 },
    { id: "W005", name: "Leonidas", class: "Spartan", attack: 88, defense: 72 },
    { id: "W006", name: "Ronaldo", class: "Viking", attack: 98, defense: 88 },
    { id: "W007", name: "Messi", class: "Knight", attack: 70, defense: 97 },
    { id: "W008", name: "Neymar", class: "Viking", attack: 92, defense: 85 },
    { id: "W009", name: "Vini", class: "Viking", attack: 87, defense: 79 },
    { id: "W0010", name: "Sesko", class: "Viking", attack: 91, defense: 80 },
    { id: "W0011", name: "Dembele", class: "Viking", attack: 90, defense: 72 }
];
let choice;

const displayWarriors = (warriors) => {
    let string = "";
    warriors.forEach((warrior) => {
        string += `ID: ${warrior.id} | Name: ${warrior.name} | Class: ${warrior.class} | Attack: ${warrior.attack} | Defense: ${warrior.defense}\n`
    });
    alert(`             LIST WARRIOWS\n
${string}`);
}

const addNewWarriors = (warriors) => {
    let newID;
    let checkID;
    do {
        newID = prompt("Nhập id mới cho chiến binh");
        checkID = warriors.find((idWarriors) => {
            return idWarriors.id.toLowerCase() == newID.toLowerCase();
        });
        if (checkID) {
            alert(`ID ${newID} đã tồn tại, vui lòng nhập ID khác!`);
        }
        else if (newID == "") {
            alert("ID Không được để trống, vui lòng nhập lại");
        }
    } while (checkID || newID == "");
    let newName;
    let checkName;
    do {
        newName = prompt("Nhập tên mới cho chiến binh");
        checkName = warriors.find((nameWarriors) => {
            return nameWarriors.name.toLowerCase() == newName.toLowerCase();
        });
        if (checkName) {
            alert(`Chiến binh ${newName} đã tồn tại, vui lòng nhập tên khác`);
        }
        else if (newName == "") {
            alert("Tên không được để trống, vui lòng nhập lại");
        }
    } while (checkName || newName == "");
    let newClass;
    let arrayOfClass = ['Samurai', 'Viking', 'Gladiator', 'Ninja', 'Knight', 'Spartan'];
    let checkClass;
    do {
        newClass = prompt("Nhập class cho chiến binh");
        checkClass = arrayOfClass.find((classWarriors) => {
            return classWarriors == newClass;
        });
        if (newClass == "") {
            alert("Class không được để trống, vui lòng nhập lại");
        }
        else if (!checkClass) {
            alert(`Class ${newClass} không hợp lệ, vui lòng nhập lại`);
        }
    } while (!checkClass || newClass == "");
    let newAttack;
    do {
        newAttack = +prompt("Nhập chỉ số tấn công cho chiến binh");
        if (isNaN(newAttack)) {
            alert(`Chỉ số Attack phải là số, vui lòng nhập lại`);
        }
        else if (newAttack < 1 || newAttack > 100) {
            alert("Chỉ số không hợp lệ, chỉ số Attack phải từ 1 => 100");
        }
    } while (isNaN(newAttack) || (newAttack < 1 || newAttack > 100));
    let newDefense;
    do {
        newDefense = +prompt("Nhập chỉ số phòng thủ cho chiến binh");
        if (isNaN(newDefense)) {
            alert(`Chỉ số Denfense phải là số, vui lòng nhập lại`);
        }
        else if (newDefense < 1 || newDefense > 100) {
            alert("Chỉ số không hợp lệ, chỉ số Defense phải từ 1 => 100");
        }
    } while (isNaN(newDefense) || (newDefense < 1 || newDefense > 100));
    let newObjectWarriors = {
        id: newID,
        name: newName,
        class: newClass,
        attack: newAttack,
        defense: newDefense,
    }
    warriors.push(newObjectWarriors);
    alert(`Đã thêm chiến binh: ${newName} vào guild`);
}

const deleteWarriors = (warrior) => {
    let searchName = prompt("Nhập tên chiến binh mà bạn muốn xóa");
    let save;
    let nameInGuild = warrior.find((warrior, index) => {
        save = index;
        return warrior.name == searchName;
    });
    if (nameInGuild) {
        let confirm = prompt("Xác nhận Yes/No:");
        if (confirm.toLowerCase() == "yes") {
            alert(`Đã xóa chiến binh ${searchName} thành công`);
            warrior.splice(save, 1);
        }
        else {
            alert(`Đã hủy thao tác xóa`);
        }
    }
    else {
        alert(`Chiến binh ${searchName} không có trong guild`);
    }
}

const updateWarriors = (warriors) => {
    let searchName = prompt("Nhập tên chiến binh mà bạn muốn cập nhật");
    let save;
    let nameInGuild = warriors.find((warrior, index) => {
        save = index;
        return warrior.name == searchName;
    });
    if (nameInGuild) {
        let updateAttack;
        let updateDefense
        do {
            updateAttack = +prompt("Nhập chỉ số tấn công mà bạn muốn cập nhật: ");
            if (isNaN(updateAttack)) {
                alert(`Chỉ số Attack phải là số, vui lòng nhập lại`);
            }
            else if (updateAttack < 1 || updateAttack > 100) {
                alert("Chỉ số không hợp lệ, chỉ số Attack phải từ 1 => 100");
            }
        } while (isNaN(updateAttack) || (updateAttack < 1 || updateAttack > 100));
        warriors[save].attack = updateAttack;
        do {
            updateDefense = +prompt("Nhập chỉ số phòng thủ mà bạn muốn cập nhật: ");
            if (isNaN(updateDefense)) {
                alert(`Chỉ số Defense phải là số, vui lòng nhập lại`);
            }
            else if (updateDefense < 1 || updateDefense > 100) {
                alert("Chỉ số không hợp lệ, chỉ số Defense phải từ 1 => 100");
            }
        } while (isNaN(updateDefense) || (updateDefense < 1 || updateDefense > 100));
        warriors[save].defense = updateDefense;
        alert(`Đã cập nhật chiến binh ${searchName}`);
    }
    else {
        alert(`Chiến binh ${searchName} không có trong guild`);
    }
}

const filterWarriorsByNameOrClass = (warriors) => {
    let chooseMode = +prompt(`Nhập chế độ tìm kiếm mà bạn muốn 
1.Tìm chiến binh theo name
2.Tìm chiến binh theo class`);
    if (chooseMode == 1) {
        let searchName = prompt("Nhập tên chiến binh bạn muốn tìm kiếm");
        let checkNameInWarriors = warriors.find((warrior) => {
            return warrior.name.toLowerCase() == searchName.toLowerCase();
        });
        if (checkNameInWarriors) {
            alert(`                    Thông tin tìm kiếm        
        Chiến binh: ${checkNameInWarriors.name} , Class: ${checkNameInWarriors.class} , Attack: ${checkNameInWarriors.attack} , Defense: ${checkNameInWarriors.defense}`);
        }
        else {
            alert(`Không tìm thấy chiến binh nào tên ${searchName}`);
        }
    }
    else if (chooseMode == 2) {
        let searchClass = prompt("Nhập class chiến binh bạn muốn tìm kiếm");
        let checkClassInWarriors = warriors.filter((warrior) => {
            return warrior.class.toLowerCase() == searchClass.toLowerCase();
        });
        if (checkClassInWarriors) {
            let string = "";
            checkClassInWarriors.forEach((element) => {
                string += `Chiến binh: ${element.name} , Class: ${element.class} , Attack: ${element.attack} , Defense: ${element.defense}\n`;
            });
            alert(`                   Thông tin tìm kiếm
        
        ${string}`);
        }
        else {
            alert(`Không có chiến binh nòa thuộc class: ${searchClass}`);
        }
    }
    else {
        alert("Chế độ không hợp lệ");
    }
}

const totalPowerWarriors = (warriors) => {
    let totalAttack = warriors.reduce((acc, crr) => {
        return acc += crr.attack;
    }, 0);
    let totalDefense = warriors.reduce((acc, crr) => {
        return acc += crr.defense;
    }, 0);
    alert(`Tổng sức mạnh của guild hiện tại
Tổng attack: ${totalAttack}
Tổng defense: ${totalDefense}`);
}

const sortByAttack = (warriors) => {
    let chooseMode = +prompt(`Chọn chế độ sắp xếp mà bạn muốn
1.Tăng dần theo Attack
2.Giảm dần theo Attack`);
    if (chooseMode == 1) {
        increaseAttack = warriors.sort((a, b) => {
            return a.attack - b.attack;
        });
        let string_1 = "";
        increaseAttack.forEach((warrior) => {
            string_1 += `ID: ${warrior.id} | Name: ${warrior.name} | Class: ${warrior.class} | Attack: ${warrior.attack} | Defense: ${warrior.defense}\n`
        });
        alert(`Danh sách sắp xếp tăng dần
${string_1}`);
    }
    else if (chooseMode == 2) {
        reduceAttack = warriors.sort((a, b) => {
            return b.attack - a.attack;
        });
        let string_2 = "";
        reduceAttack.forEach((warrior) => {
            string_2 += `ID: ${warrior.id} | Name: ${warrior.name} | Class: ${warrior.class} | Attack: ${warrior.attack} | Defense: ${warrior.defense}\n`
        });
        alert(`Danh sách sắp xếp giảm dần
${string_2}`);
    }
    else {
        alert("Chế độ không hợp lệ");
    }
}

const classCoverageCheck = (warriors) => {
    let countClassSamurai = 0;
    let countClassViking = 0;
    let countClassGladiator = 0;
    let countClassNinja = 0;
    let countClassKnight = 0;
    let countClassSpartan = 0;
    warriors.forEach((warrior) => {
        if (warrior.class == "Samurai") {
            countClassSamurai++;
        }
        else if (warrior.class == "Viking") {
            countClassViking++;
        }
        else if (warrior.class == "Gladiator") {
            countClassGladiator++;
        }
        else if (warrior.class == "Ninja") {
            countClassNinja++;
        }
        else if (warrior.class == "Knight") {
            countClassKnight++;
        }
        else if (warrior.class == "Spartan") {
            countClassSpartan++;
        }
    });
    alert(`Số lượng chiến binh theo class hiện tại
Samurai: ${countClassSamurai} chiến binh
Viking: ${countClassViking} chiến binh
Gladiator: ${countClassGladiator} chiến binh
Ninja: ${countClassNinja} chiến binh
Knight: ${countClassKnight} chiến binh
Spartan: ${countClassSpartan} chiến binh`);
    let newArray = [];
    newArray.push({ class: "Samurai", quantity: countClassSamurai },
        { class: "Viking", quantity: countClassViking },
        { class: "Gladiator", quantity: countClassGladiator },
        { class: "Ninja", quantity: countClassNinja },
        { class: "Knight", quantity: countClassKnight },
        { class: "Spartan", quantity: countClassSpartan });
    let searchClass = prompt("Nhập class mà bạn muốn kiếm tra");
    let checkClass = newArray.find((element) => {
        return element.class.toLowerCase() == searchClass;
    });
    if (checkClass) {
        if (checkClass.quantity >= warriors.length * 0.5) {
            alert(`Guild thiên về class ${searchClass} quá nhiều (${checkClass.quantity} chiến binh), dễ bị khắc chế bởi các class đối lập!`);
        }
        let saveClass = newArray.filter((element) => {
            return element.quantity > 0;
        });
        if (saveClass.length <= 3) {
            alert("Guild thiếu đa dạng class! Nên tuyển thêm các class khác để cân bằng đội hình.");
        }
        else {
            alert("Guild khá cân bằng về class! Coverage tốt, sẵn sàng cho trận chiến lớn.")
        }
    }
    else {
        alert("Không tìm thấy class mà bạn tìm kiếm");
    }
}

const simulateBattle = (warriors) => {
    let warrior_1;
    let checkWarrior_1
    do {
        warrior_1 = prompt("Nhập tên chiến binh 1");
        checkWarrior_1 = warriors.find((warrior) => {
            return warrior.name == warrior_1;
        });
        if(checkWarrior_1) {
            let warrior_2;
            let checkWarrior_2
            do {
                warrior_2 = prompt("Nhập tên chiến binh 2");
                checkWarrior_2 = warriors.find((element) => {
                    return element.name == warrior_2;
                });
                if (checkWarrior_2) {
                    if (warrior_2 == warrior_1) {
                        alert("Không được nhập tên trùng với chiến binh 1");
                    }
                    else {
                        let damePlayer_1 = checkWarrior_1.attack - Math.floor(checkWarrior_2.defense/2);
                        let damePlayer_2 = checkWarrior_2.attack - Math.floor(checkWarrior_1.defense/2);
                        let winner ;
                        if(checkWarrior_2.defense - damePlayer_1 > checkWarrior_1.defense - damePlayer_2) {
                            winner = checkWarrior_2.name;
                        }
                        else {
                            winner = checkWarrior_1.name;
                        }
                        alert(`Trận đấu: ${checkWarrior_1.name} (${checkWarrior_1.class}) vs ${checkWarrior_2.name} (${checkWarrior_2.class})

Hiệp 1: ${checkWarrior_1.name} tấn công →  gây ${damePlayer_1} sát thương cho ${checkWarrior_2.name} (Defense còn lại: ${checkWarrior_2.defense - damePlayer_1})
Hiệp 1: ${checkWarrior_2.name} tấn công →  gây ${damePlayer_2} sát thương cho ${checkWarrior_1.name} (Defense còn lại: ${checkWarrior_1.defense - damePlayer_2})
Kết quả: ${winner} thắng!`);
                    }
                }
                else {
                    alert("Tên chiến binh 2 không có trong danh sách, vui lòng nhập lại!")
                }
            } while (!checkWarrior_2 || (warrior_2 == warrior_1));
        }
        else {
            alert("Tên chiến binh 1 không có trong danh sách, vui lòng nhập lại!");
        }
    } while (!checkWarrior_1);
}
do {
    choice = +prompt(`=========================================   
ANCIENT WARRIORS GUILD - QUAN LÝ GUILD
=========================================
1. Hiển thị danh sách chiến binh hiện tại
2. Thêm chiến binh mới
3. Xóa chiến binh
4. Cập nhật thông tin chiến binh
5. Tìm kiếm chiến binh (theo tên hoac class)
6. Tính tổng sức mạnh guild (attack + defense)
7. Sắp xếp danh sách theo attack
8. Kiểm tra độ cân bang guild theo class
9. Mô phỏng trận chiến 1v1
0. Thoát chương trình
=========================================`);
    switch (choice) {
        case 1:
            displayWarriors(warriors);
            break;
        case 2:
            addNewWarriors(warriors);
            break;
        case 3:
            deleteWarriors(warriors);
            break;
        case 4:
            updateWarriors(warriors);
            break;
        case 5:
            filterWarriorsByNameOrClass(warriors);
            break;
        case 6:
            totalPowerWarriors(warriors);
            break;
        case 7:
            sortByAttack(warriors);
            break;
        case 8:
            classCoverageCheck(warriors);
            break;
        case 9:
            simulateBattle(warriors)
            break;
        case 0:
            break;
        default:
            break;
    }
} while (choice != 0);
