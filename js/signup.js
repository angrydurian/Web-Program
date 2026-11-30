// ===== 회원가입 · 댓글 페이지 =====
// 댓글은 브라우저의 localStorage에 저장됩니다.
// (새로고침해도 남아 있지만, 각자의 브라우저에만 저장됨)

const form = document.getElementById("comment-form");
const list = document.getElementById("comment-list");
const STORAGE_KEY = "guestbook-comments";

// ----- 저장 / 불러오기 -----
function loadComments() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveComments(comments) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
  } catch (e) { /* 저장소를 못 쓰는 환경이면 무시 */ }
}

let comments = loadComments();

// 사용자가 입력한 글자를 안전하게 표시 (태그가 실행되지 않게)
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function stars(n) {
  return "★".repeat(n) + "☆".repeat(5 - n);
}

function formatTime(ms) {
  const d = new Date(ms);
  return d.getFullYear() + "." + String(d.getMonth() + 1).padStart(2, "0") + "." +
    String(d.getDate()).padStart(2, "0") + " " +
    String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}

// ----- 댓글 목록 그리기 -----
function renderComments() {
  const order = document.getElementById("sort-order").value;
  const sorted = comments.slice();
  if (order === "new") sorted.sort(function (a, b) { return b.time - a.time; });
  if (order === "old") sorted.sort(function (a, b) { return a.time - b.time; });
  if (order === "like") sorted.sort(function (a, b) { return b.likes - a.likes; });

  list.innerHTML = "";
  sorted.forEach(function (c) {
    const li = document.createElement("li");
    li.className = "comment";
    li.dataset.id = c.id;
    li.style.background = c.color;

    let tagsHtml = "";
    c.tags.forEach(function (t) {
      tagsHtml += '<span class="tag">#' + escapeHtml(t) + "</span>";
    });

    li.innerHTML =
      '<div class="comment-top">' +
        "<strong>" + escapeHtml(c.name) + "</strong>" +
        '<span class="visitor">' + escapeHtml(c.visitor) + "</span>" +
        '<span class="rating">' + stars(c.rating) + "</span>" +
        '<span class="time">' + formatTime(c.time) + "</span>" +
      "</div>" +
      '<p class="comment-text">' + escapeHtml(c.content) + "</p>" +
      (c.bestPage ? '<p class="best-page">👍 가장 좋았던 페이지: ' + escapeHtml(c.bestPage) + "</p>" : "") +
      '<div class="tags">' + tagsHtml + "</div>" +
      '<div class="comment-actions">' +
        '<button type="button" class="like-btn">♥ ' + c.likes + "</button>" +
        '<button type="button" class="delete-btn">삭제</button>' +
      "</div>" +
      '<div class="delete-box hidden">' +
        '<input type="password" class="delete-pw" placeholder="비밀번호 입력">' +
        '<button type="button" class="delete-ok">삭제 확인</button>' +
        '<span class="delete-msg"></span>' +
      "</div>";
    list.appendChild(li);
  });

  document.getElementById("comment-count").textContent = comments.length;
  document.getElementById("empty-msg").classList.toggle("hidden", comments.length > 0);
}

renderComments();

// ----- 입력 검사 -----
function showMsg(id, text, ok) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = "msg " + (ok ? "ok" : "error");
}

function checkName() {
  const v = document.getElementById("name").value.trim();
  if (v.length < 1) { showMsg("name-msg", "이름을 입력하세요.", false); return false; }
  showMsg("name-msg", "✓", true); return true;
}

function checkPassword() {
  const v = document.getElementById("password").value;
  if (v.length < 4) { showMsg("password-msg", "4자 이상 입력하세요.", false); return false; }
  showMsg("password-msg", "✓", true); return true;
}

function checkVisitor() {
  if (!form.querySelector('input[name="visitor"]:checked')) { showMsg("visitor-msg", "하나를 선택하세요.", false); return false; }
  showMsg("visitor-msg", "", true); return true;
}

function checkContent() {
  const v = document.getElementById("content").value.trim();
  if (v.length < 2) { showMsg("content-msg", "댓글을 2자 이상 입력하세요.", false); return false; }
  showMsg("content-msg", "", true); return true;
}

// [이벤트] focus / blur : 입력칸에 들어가면 라벨 강조, 나가면 검사
const checks = { "name": checkName, "password": checkPassword, "content": checkContent };
Object.keys(checks).forEach(function (id) {
  const input = document.getElementById(id);
  const label = form.querySelector('label[for="' + id + '"]');
  input.addEventListener("focus", function () {
    label.classList.add("focused");
  });
  input.addEventListener("blur", function () {
    label.classList.remove("focused");
    checks[id]();
  });
});

// [이벤트] change : 방문자 유형 라디오 선택
form.querySelectorAll('input[name="visitor"]').forEach(function (radio) {
  radio.addEventListener("change", checkVisitor);
});

// [이벤트] change : 태그 체크박스 선택 개수 세기
form.querySelectorAll('input[name="tag"]').forEach(function (box) {
  box.addEventListener("change", function () {
    const count = form.querySelectorAll('input[name="tag"]:checked').length;
    document.getElementById("tag-count").textContent = count + "개 선택됨";
  });
});

// [이벤트] input : 별점 슬라이더 값을 별로 표시
document.getElementById("rating").addEventListener("input", function () {
  document.getElementById("rating-value").textContent = stars(Number(this.value));
});

// [이벤트] input : 댓글 글자 수 세기
document.getElementById("content").addEventListener("input", function () {
  document.getElementById("content-count").textContent = this.value.length + " / 200";
});

// [이벤트] keyup : Ctrl+Enter 로 바로 등록
document.getElementById("content").addEventListener("keyup", function (e) {
  if (e.ctrlKey && e.key === "Enter") {
    form.requestSubmit();
  }
});

// [이벤트] submit : 댓글 등록
form.addEventListener("submit", function (e) {
  e.preventDefault(); // 페이지가 새로고침되지 않게 막기

  const ok = [checkName(), checkPassword(), checkVisitor(), checkContent()];
  if (ok.includes(false)) {
    document.getElementById("form-msg").textContent = "빨간 글씨로 표시된 항목을 다시 확인해 주세요.";
    return;
  }
  document.getElementById("form-msg").textContent = "";

  const tags = [];
  form.querySelectorAll('input[name="tag"]:checked').forEach(function (b) {
    tags.push(b.value);
  });

  comments.push({
    id: Date.now(),
    time: Date.now(),
    name: document.getElementById("name").value.trim(),
    password: document.getElementById("password").value, // 과제용 예제라 그대로 저장
    visitor: form.querySelector('input[name="visitor"]:checked').value,
    bestPage: document.getElementById("best-page").value,
    tags: tags,
    rating: Number(document.getElementById("rating").value),
    color: document.getElementById("color").value,
    content: document.getElementById("content").value.trim(),
    likes: 0
  });
  saveComments(comments);
  renderComments();

  // 이름은 남겨 두고 나머지 칸만 비우기 (연속으로 댓글 달기 편하게)
  const name = document.getElementById("name").value;
  form.reset();
  document.getElementById("name").value = name;
  resetDisplays();
  list.scrollIntoView({ behavior: "smooth" });
});

// 표시용 글자들 초기화
function resetDisplays() {
  form.querySelectorAll(".msg").forEach(function (m) { m.textContent = ""; m.className = "msg"; });
  document.getElementById("tag-count").textContent = "0개 선택됨";
  document.getElementById("content-count").textContent = "0 / 200";
  document.getElementById("rating-value").textContent = stars(5);
}

// [이벤트] reset : 다시 쓰기 버튼 (입력칸이 비워진 뒤 표시도 초기화)
form.addEventListener("reset", function () {
  setTimeout(resetDisplays, 0);
});

// [이벤트] click : 좋아요 / 삭제 (목록 전체에 한 번만 등록)
list.addEventListener("click", function (e) {
  const li = e.target.closest(".comment");
  if (!li) return;
  const id = Number(li.dataset.id);
  const comment = comments.find(function (c) { return c.id === id; });

  if (e.target.classList.contains("like-btn")) {
    comment.likes++;
    saveComments(comments);
    renderComments();
  }

  // 삭제 버튼 → 비밀번호 입력칸 열기/닫기
  if (e.target.classList.contains("delete-btn")) {
    const box = li.querySelector(".delete-box");
    box.classList.toggle("hidden");
    box.querySelector(".delete-pw").focus();
  }

  // 삭제 확인 → 비밀번호 비교
  if (e.target.classList.contains("delete-ok")) {
    const pw = li.querySelector(".delete-pw").value;
    if (pw === comment.password) {
      comments = comments.filter(function (c) { return c.id !== id; });
      saveComments(comments);
      renderComments();
    } else {
      li.querySelector(".delete-msg").textContent = "비밀번호가 틀렸습니다.";
    }
  }
});

// [이벤트] change : 정렬 순서 바꾸기
document.getElementById("sort-order").addEventListener("change", renderComments);
