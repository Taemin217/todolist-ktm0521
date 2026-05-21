
function login(){
  const logininputid = document.getElementById("loginid").value;
  const logininputpw = document.getElementById("loginpw").value;

  const userData = localStorage.getItem(logininputid);

  if(!userData) {
    alert("존재하지 않는 아이디입니다.")
    return;
  }
    if(userData === logininputpw) {
    alert("로그인 성공!")
    localStorage.setItem('loggedInUser', logininputid);
    window.location.href='todo.html';
    
    /*
    const previousValue = window.opener.logininputid;
    console.log(previousValue);
    */

    /* 
    const welcome = document.createElement('div');
    const welcomeh2 = document.createElement('h2');

    welcomeh2.textContent = `${logininputid}님 환영합니다.`
    welcome.appendChild(welcomeh2);
    document.body.appendChild(welcome);
     */
  }
}

document.getElementById("btnlogin").addEventListener("click",login);

