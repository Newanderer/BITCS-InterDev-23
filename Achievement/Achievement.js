var AchievementName = ["《餐厅里的守望者》","永不巡回的恋","犹豫就会败北","茕茕孑立（恋一巡）","《沉默的大多数》","外祖母悖论","一吐为快","怀民亦未寝","短视频时代","“这位妹妹，我曾见过的”","身为相机的你","时间巡回中的恋", "恋的巡回，心的缝补"];

//返回键绑定的函数
function historyBack() {
    window.history.back();
}
//传入成就编号，此函数会将为当前登录的用户记录成就获取情况
function AddNewAchieve(AchieveNumber) {
    let Player = JSON.parse(localStorage.getItem("temp"));
    Player.Achievement[AchieveNumber] = 1;
    localStorage.removeItem("temp");
    localStorage.setItem("temp", JSON.stringify(Player));
    localStorage.setItem(Player.name, JSON.stringify(Player));
}

