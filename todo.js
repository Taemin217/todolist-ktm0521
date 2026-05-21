/*const currentUser = localStorage.getItem('loggedInUser');
const USER_TODO_KEY = `todo_${currentUser}`;
let todoList = JSON.parse(localStorage.getItem(USER_TODO_KEY)) || [];
function saveData() {
  localStorage.setItem(USER_TODO_KEY, JSON.stringify(todoList));
}

function add(){
  const input = document.getElementById('doit').value; //입력 값 받기
  const div = document.getElementById('list'); //입력창 아래 큰 디브
  const div2 = document.createElement('div'); //큰 디브 안에 계속 추가되는 작은 디브
  const span = document.createElement('span'); //입력한 값 넣어줄 공간 마련
  span.textContent = input; //바로 위의 태그에 입력 받은 값 넣어줌
  
  const checkbox = document.createElement('input'); //체크박스 생성
  checkbox.type = 'checkbox';
  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
        span.style.textDecoration = 'line-through'; // 취소선 긋기
    } else {
        span.style.textDecoration = 'none';         // 취소선 제거
    }
  });

  const deleteBtn = document.createElement('button'); //'제거하기' 버튼 생성
  deleteBtn.textContent = '제거하기';
  deleteBtn.addEventListener('click', (event) => { 
    event.target.parentNode.remove(); //클릭 시 해당 버튼의 부모 태그(작은 디브) 제거
  });
  
  if (input === '') {
    alert("할 일을 입력하세요.")
  }
  else {
    div.appendChild(div2);
    div2.appendChild(checkbox);
    div2.appendChild(span);
    div2.appendChild(deleteBtn);
  }
  document.getElementById('doit').value = ''
  
  
  //const userId = sessionStorage.getItem('loggedInUser');

  //localStorage.setItem(userId,input);
}

document.getElementById('add-btn').addEventListener('click',add); */


const currentUser = localStorage.getItem('loggedInUser');
const USER_TODO_KEY = `todo_${currentUser}`;

// 로컬스토리지에서 이 유저의 데이터 가져오기 (없으면 빈 배열)
let todoList = JSON.parse(localStorage.getItem(USER_TODO_KEY)) || [];

// [추가] 데이터를 로컬스토리지에 저장하는 함수
function saveData() {
  localStorage.setItem(USER_TODO_KEY, JSON.stringify(todoList));
}

// [추가] 페이지가 처음 열렸을 때, 로컬스토리지에 있던 기존 데이터를 화면에 그려주는 함수
function loadTodoList() {
  // 로컬스토리지에 저장된 배열을 돌면서 화면에 하나씩 추가해줍니다.
  todoList.forEach((todo) => {
    createTodoElement(todo.text, todo.checked);
  });
}

// 할 일 요소를 생성해서 화면에 붙이는 핵심 함수 (기존 add의 내부 로직 분리)
function createTodoElement(text, isChecked = false) {
  const div = document.getElementById('list'); // 입력창 아래 큰 디브
  const div2 = document.createElement('div'); // 큰 디브 안에 계속 추가되는 작은 디브
  const span = document.createElement('span'); // 입력한 값 넣어줄 공간 마련
  span.textContent = text; 

  const checkbox = document.createElement('input'); // 체크박스 생성
  checkbox.type = 'checkbox';
  checkbox.checked = isChecked; // 저장되어 있던 체크 상태 반영

  // 초기 체크 상태에 따른 취소선 설정
  if (isChecked) {
    span.style.textDecoration = 'line-through';
  }

  // 체크박스 변경 이벤트
  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
      span.style.textDecoration = 'line-through';
    } else {
      span.style.textDecoration = 'none';
    }
    
    // [수정] 데이터 배열에서도 해당 항목을 찾아 상태를 업데이트하고 저장합니다.
    const targetTodo = todoList.find(todo => todo.text === text);
    if (targetTodo) {
      targetTodo.checked = checkbox.checked;
      saveData();
    }
  });

  const deleteBtn = document.createElement('button'); // '제거하기' 버튼 생성
  deleteBtn.textContent = '제거하기';
  deleteBtn.addEventListener('click', (event) => { 
    event.target.parentNode.remove(); // 화면에서 제거
    
    // [수정] 데이터 배열에서도 지우고 로컬스토리지에 저장합니다.
    todoList = todoList.filter(todo => todo.text !== text);
    saveData();
  });

  // 조립해서 화면에 넣기
  div.appendChild(div2);
  div2.appendChild(checkbox);
  div2.appendChild(span);
  div2.appendChild(deleteBtn);
}

// '+' 버튼 누르면 실행되는 함수
function add() {
  const inputElement = document.getElementById('doit');
  const input = inputElement.value.trim(); // trim()으로 앞뒤 공백 제거

  if (input === '') {
    alert("할 일을 입력하세요.");
    return; // 빈 값이면 함수를 여기서 종료
  }

  // 1. 화면에 새로 만든 투두 추가
  createTodoElement(input, false);

  // 2. 데이터 배열에 객체 형태로 추가
  todoList.push({
    text: input,
    checked: false
  });

  // 3. 로컬스토리지에 최종 저장
  saveData();

  // 입력창 비우기
  inputElement.value = '';
}

// 이벤트 리스너 등록
document.getElementById('add-btn').addEventListener('click', add);

// [중요] 페이지 로드 시 기존 로그인 유저의 투두리스트 불러와서 실행하기
loadTodoList();