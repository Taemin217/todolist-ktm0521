function signup(){
  const id = document.getElementById("name").value;
  const pw = document.getElementById("pw").value;

  localStorage.setItem(id,pw);
  alert("회원가입완료");
  location.href='login.html'
}

document.getElementById("btnsign").addEventListener("click", signup);


