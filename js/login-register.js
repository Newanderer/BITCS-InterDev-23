//注册函数
function reg(event) {
  event.preventDefault(); // 阻止默认的表单提交行为

  var username = document.getElementById("regUN").value;
  var password = document.getElementById("regPWD").value;
  var MSYGameAddress = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  var MSYGameName = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  var MSYTime = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  var MSYback = [0, 0, 0, 0, 0, 0, 0, 0, 0];
  var MSYflag = [0, 0, 0, 0, 0];
  var Achievement = [0, 0, 0, 0, 0, 0, 0, 0];
  var MSYclick = [0, 0, 0, 0, 0, 0, 0, 0];
  var achi7 = 0;
  /* ------------- */
  if (window.localStorage.userArr != "undefined" && window.localStorage.userArr != undefined) {//判断是否存在
    var array = JSON.parse(window.localStorage.userArr);
  }
  else {
    array = [];//创建一个新数组
  }
  for (var i = 0; i < array.length; i++) {
    if (username == array[i].username) {//判断是否有相同账号
      alert("该账号已存在");
      return;
    }
  }
  var obj = { // 用户结构体
    username: username,
    password: password,
    MSYGameName:MSYGameName,
    MSYGameAddress:MSYGameAddress,
    MSYflag:MSYflag,
    MSYTime:MSYTime,
    MSYback:MSYback,
    Achievement:Achievement,
    MSYclick:MSYclick,
    achi7:achi7,
  }
  array.push(obj);
  window.localStorage.userArr = JSON.stringify(array);
  window.alert("注册成功！");
//当前游戏存储内容
  window.localStorage.username = username;
  window.localStorage.password = password;

  window.location.assign("login.html");
  
}

//登录函数
function log(event) {
  event.preventDefault(); // 阻止表单默认提交行为
//重置用户信息
  window.localStorage.userid = -1;
  window.localStorage.username = undefined;
  window.localStorage.MSYgamename = undefined;


  var username_text = document.getElementById("logUN").value;
  var password_text = document.getElementById("logPWD").value;
  var isHad = false; //定义一个开关变量
  var index = 0; //定义一个下标确定用户
  var rememberMeCheckbox = document.getElementById('rememberMe');//是否记住

  if (window.localStorage.userArr) {//判断是否存在
    //alert(window.localStorage.userArr);
    var array = JSON.parse(window.localStorage.userArr);
    //alert(obj[0].username + "：" + obj[0].score);
  } 
  else {
    alert("请先注册一个用户");
    return;
  }
  for (var i = 0; i < array.length; i++) {
    if (username_text == array[i].username) {  //有这个账号
      isHad = true;
      index = i;
    }
  }
  if (isHad) {  //如果存在
    if (password_text == array[index].password) {
      //alert("登入成功");
      //将用户信息更新
      window.localStorage.userid = index;
      var Arr = JSON.parse(window.localStorage.userArr);

      window.localStorage.username = Arr[index].username;
      window.localStorage.password = Arr[index].password;

      if (rememberMeCheckbox.checked) {
        window.localStorage.MSYremember = 1;
      } 
      else {
        // 如果没有勾选 "Remember me"，则清除本地存储中的用户名和密码
        window.localStorage.MSYremember = -1;
      }

      window.location.href = "theme.html";
      return;
    }
    else {
      alert("密码错误");
    }
  } else {  //账号不存在或输入错误
    alert('账号不存在或输入错误');
  }

}

