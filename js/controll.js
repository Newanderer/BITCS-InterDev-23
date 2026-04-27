//每一个页面的数据保存在同文件夹下 op.js 的op对象里

var count = op.steps;//总点击次数
var pagename = op.nextpage;
var page_type = op.type;//场景类型：0为自动跳转，1为分支选择，2为结局决定
var click = 0;//当前点击次数

//显示对话函数
function next_text() {
    $("#texts").hide();
    $("#name").hide();
    if(op.texts[click] == "none"){
        $("#dialog, #text-box").hide();
    }
    else{
        $("#dialog, #text-box").show();
    }
        
    if (op.name[click] != "旁白") {
        document.getElementById("name").innerHTML =  op.name[click];
    }
    else {
        document.getElementById("name").innerHTML = "<br>";
    }
    document.getElementById("texts").innerHTML = op.texts[click];
    $("#texts").fadeIn();
    $("#name").fadeIn();
    return;
}

//显示小立绘
function next_small() {
    if (click == 0) {
        if (op.small[click] != "none") {
            document.getElementById("small_pic").src = "../../../素材/小立绘/" + op.small[click] + ".png";
            $("#small_pic").fadeIn();
        }
        else {
            document.getElementById("small_pic").src = "../../images/logo.png";
        }
    }
    else {
        if (op.small[click - 1] != op.small[click]) {
            $("#small_pic").hide();
            if (op.small[click] == "none") {
                document.getElementById("small_pic").src = "../../images/logo.png";
            }
            else {
                document.getElementById("small_pic").src = "../../../素材/小立绘/" + op.small[click] + ".png";
            }
            $("#small_pic").fadeIn();
        }
    }
    return;
}

//显示大立绘
function next_big() {
    if (click == 0) {
        if (op.big[click] != "none") {
            document.getElementById(op.bigpos[click]).src = "../../images/character/" + op.big[click] + ".png";
            $(op.bigpos[click]).fadeIn();
        }
    }
    else {

        if (op.bigpos[click] != op.bigpos[click - 1] || op.big[click] != op.big[click - 1]) {
            if(op.bigpos[click-1] != "none"){
                document.getElementById(op.bigpos[click-1]).src = "../../images/背景/none.png";
            }
            if (op.big[click] == "none") {
                document.getElementById(op.bigpos[click-1]).src = "../../images/背景/none.png";
            }
            else {
                document.getElementById(op.bigpos[click]).src = "../../images/character/" + op.big[click] + ".png";
            }
            $(op.bigpos[click]).fadeIn();
        }
    }
    return;
}

//跳转指定页面
function goto(apage) {
    $("body").fadeOut(100, function () { window.location.replace(apage); })
};

//切换背景图片
var num = 0;
function changeBackground() {
    var nowbackground = window.localStorage.MSYbackgroundIMG;
    if (op.background[click] != "none" && op.background[click] != nowbackground) {
        const backgroundImage1 = $('#1');
        const backgroundImage2 = $('#2');
        const nextImage = "../../images/background/" + op.background[click]; // 下一张背景图片的路径

        if(num == 0){
            // 淡出ID为1的背景图片，同时淡入ID为2的背景图片
            backgroundImage1.animate({ opacity: 0 }, {
                duration: 2000,
                step: function (now) {
                // 在淡出的过程中，同时淡入ID为2的背景图片
                    backgroundImage2.css('background-image', `url('${nextImage}')`);
                    backgroundImage2.css('opacity', 1 - now);
                },
            });
            num = 1;
        }
        else{
            // 淡出ID为2的背景图片，同时淡入ID为1的背景图片
            backgroundImage2.animate({ opacity: 0 }, {
                duration: 2000,
                step: function (now) {
                // 在淡出的过程中，同时淡入ID为2的背景图片
                    backgroundImage1.css('background-image', `url('${nextImage}')`);
                    backgroundImage1.css('opacity', 1 - now);
                },
            });
            num = 0;
        }
    }
    window.localStorage.MSYbackgroundIMG = op.background[click];
}

function bgmchange(){
    var nowbgm = op.bgm[click];
    if(nowbgm != window.localStorage.nowbgm && nowbgm != "none"){
        window.localStorage.nowbgm = nowbgm;
    }
}

//总控函数
function next_move(ending) {
    //如果当前未到该页面结束，执行一系列动画
    if (click < count) {
        next_text();
        next_small();
        next_big();
        changeBackground();
        bgmchange();
        click++;
        window.localStorage.nowclick = click;
    }
    else {//本页面已结束
        window.localStorage.nowclick = 0;
        switch (page_type) {
            case 0://自动跳转
                goto("../" + pagename);
                break;
            case 1://分支选择框出现
                $("#selection_box").fadeIn();
                $("#tips").fadeIn();
                break;
            case 2:
                $("#_selection_box").fadeIn();
                break;
        }
    }
};

function skip(){
    click = op.steps-1;
    document.getElementById('skip').classList.toggle('active');
    var moveElement = document.getElementById('move'); // 获取具有id="move"的元素
    if (moveElement) {
        moveElement.click(); // 模拟点击该元素
    }
}

//当前时间获取
function getCurrentDateTime() {
    var currentDate = new Date();
    
    var year = currentDate.getFullYear();
    var month = (currentDate.getMonth() + 1).toString().padStart(2, '0'); // 月份从0开始，需要加1并补零
    var day = currentDate.getDate().toString().padStart(2, '0');
    var hours = currentDate.getHours().toString().padStart(2, '0');
    var minutes = currentDate.getMinutes().toString().padStart(2, '0');
    
    var dateTimeString = year + '/' + month + '/'  + day + ' ' + hours + ':' + minutes;
    
    return dateTimeString;
  }

//保存函数
function Save (situation){
    var urlSearchParams = new URLSearchParams(window.location.search);
    var referrer = urlSearchParams.get("referrer");
    
    var MSYGameAddress = referrer;
    var MSYGameName = window.localStorage.MSYgamename;//获取当前章节信息
    var currentDateTime = getCurrentDateTime(); // 获取当前时间
    var backgroundIMG = window.localStorage.MSYbackgroundIMG;
    var nowclick = window.localStorage.nowclick;

    //添加章节信息和存档时间
    document.getElementById('gamename'+situation).textContent = MSYGameName;
    document.getElementById('time'+situation).textContent = currentDateTime;

    var index = window.localStorage.userid;
    if (index == -1 || index == undefined) {
        alert("未能确定当前用户状态，保存失败")
        return;
    }
    var array = JSON.parse(window.localStorage.userArr);
    array[index].MSYGameName[situation] = MSYGameName;
    array[index].MSYGameAddress[situation] = MSYGameAddress;
    array[index].MSYTime[situation] = currentDateTime;
    array[index].MSYback[situation] = backgroundIMG;
    array[index].MSYclick[situation] = nowclick;
    window.localStorage.userArr = JSON.stringify(array);
    alert("保存成功");
}

function Load(situation) {
    var index = window.localStorage.userid;
    if (index == -1 || index == undefined) {
        alert("未能确定当前用户状态，加载失败");
        return;
    }

    var array = JSON.parse(window.localStorage.userArr);
    var MSYGameAddress = array[index].MSYGameAddress[situation];

    if (MSYGameAddress != 0) {
        window.localStorage.nowclick = array[index].MSYclick[situation];//new
        window.location.href = MSYGameAddress;
    } 
    else {
        alert("找不到游戏地址");
    }
}

//返回主页
function Return() {
    window.location.href ="../../pages/theme.html";
}

//页面转跳函数
function redirectToNewPage(nextpage) {
    // 在上一页中跳转到下一页时传递上一页的 URL
    var nextPageURL = nextpage + "?referrer=" + encodeURIComponent(window.location.href);
    window.location.href = nextPageURL;
}

function raise_flag(state){
    var index = window.localStorage.userid;
    if (index == -1 || index == undefined) {
        alert("未能确定当前用户状态，加载失败");
        return;
    }

    var array = JSON.parse(window.localStorage.userArr);
    array[index].MSYflag[state] = 1;
    window.localStorage.userArr = JSON.stringify(array);
}

//auto功能实现
var autoClickInterval; // 保存定时器的引用
var autoClickEnabled = false; // 记录是否启用自动点击

function startAutoClick() {
    if (autoClickEnabled) {
        // 停止自动点击
        clearInterval(autoClickInterval);
        autoClickEnabled = false;
        document.getElementById('op_auto').style.color = ""; // 恢复按钮文本颜色
    }
    else {
        // 启用自动点击
        autoClickInterval = setInterval(function() {
            // 模拟点击 "SKIP" 按钮
            document.getElementById('move').click();
        }, 2000); // 设置时间间隔，这里是每1.8秒触发一次点击

        autoClickEnabled = true;
        document.getElementById('op_auto').style.color = "#c0d4e7"; // 修改按钮文本颜色为红色
    }
}


// config 和 save 菜单
 window.onload = function () {
    var array = JSON.parse(window.localStorage.userArr);
    var index = window.localStorage.userid;
 /*  document.getElementById("config_h1").innerHTML = array[index].username;
    document.getElementById("save_h1").innerHTML = array[index].username;
    var ach = 0;
    if (array[index].achi1 == 1) ach++;
    if (array[index].achi2 == 1) ach++;
    if (array[index].achi3 == 1) ach++;
    if (array[index].achi4 == 1) ach++;
    if (array[index].achi5 == 1) ach++;
    if (array[index].achi6 == 1) ach++;
    if (array[index].achi7 == 2) ach++;
    if (array[index].achi1 + array[index].achi2 + array[index].achi3 + array[index].achi4 == 4) ach++;
    document.getElementById("achievement_").innerHTML = ach + "/8";*/
}


function CV() {
    var value1 = document.getElementById("volume").value;
    var percent = value1 / 100;
    window.localStorage.nowvolume = percent;
}

function MusicPlayer() {//对话框音效
    var music = document.getElementById("music");
    if(op.music[click] != "none"){
        music.src = "../../bgm/" + op.music[click] + ".mp3";
        music.play();
        music.loop = false;
        music.preload = true;
        music.volume = 1;
    }
    if(op.music[click] == "pause") music.pause();
}

function MusicPlayer2() {//选择分支音效
    var music = document.getElementById("music2");
    music.play();
    music.loop = false;
    music.preload = true;
    music.volume = 1;
}

function Menuplay (){//开菜单
     document.getElementById('op_menu').style.display = "none";
     document.getElementById('op_dismenu').style.display = "block";
     document.getElementById('op_dismenu').style.backgroundColor = "red";
     document.getElementById('op_return').style.display = "block";
     document.getElementById('op_load').style.display = "block";
     document.getElementById('op_save').style.display = "block";
     document.getElementById('op_auto').style.display = "block";
     document.getElementById('op_skip').style.display = "block";
    
}
function disMenuplay (){//关菜单
     document.getElementById('op_menu').style.display = "block";
     document.getElementById('op_dismenu').style.display = "none";
     document.getElementById('op_return').style.display = "none";
     document.getElementById('op_load').style.display = "none";
     document.getElementById('op_save').style.display = "none";
     document.getElementById('op_auto').style.display = "none";
     document.getElementById('op_skip').style.display = "none";
}

/*
// menu菜单界面
function Config() {
    document.getElementById('config').classList.toggle('active');
}
function Save_(section, page) {
    var gamename = '场景' + section + '第' + page + '页';
    document.getElementById("process_").innerHTML = gamename;
    document.getElementById('save').classList.toggle('active');
    window.localStorage.temp_gamename = gamename;
}
function _Save_() { 
    document.getElementById('save').classList.toggle('active');
}
*/

/*function Save1 (section = '0', page = '0') {
    var GameAddress = '../主体/sites/' + window.location.href.split('/sites/')[1]; // 更新了页面保存逻辑，可以减少出错的概率
    var GameName = window.localStorage.temp_gamename; // 可以再少改一个参数，减少出错率
    var index = window.localStorage.userid;
    if (index == -1 || index == undefined) {
        alert("未能确定当前用户状态，保存失败")
        return;
    }
    var array = JSON.parse(window.localStorage.userArr);
    array[index].GameName = GameName;
    array[index].GameAddress = GameAddress;
    window.localStorage.userArr = JSON.stringify(array);
    alert(GameName + "保存成功");
}*/
