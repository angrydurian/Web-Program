// ===== 모든 페이지 공통 기능 =====

// [이벤트] DOMContentLoaded : 페이지가 다 읽히면 실행
document.addEventListener("DOMContentLoaded", function () {
  // 1) 현재 페이지 메뉴에 표시하기
  const currentPage = document.body.dataset.page;
  const links = document.querySelectorAll(".main-nav a[data-key]");
  links.forEach(function (link) {
    if (link.dataset.key === currentPage) {
      link.classList.add("active");
    }
  });

  // 2) 푸터에 오늘 날짜 표시
  const today = new Date();
  const days = ["일", "월", "화", "수", "목", "금", "토"];
  document.getElementById("today-date").textContent =
    today.getFullYear() + "년 " + (today.getMonth() + 1) + "월 " +
    today.getDate() + "일 (" + days[today.getDay()] + ")";

  // 3) 저장된 테마 불러오기
  try {
    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark");
      document.getElementById("theme-toggle").textContent = "☀️";
    }
  } catch (e) { /* 저장소를 못 쓰는 환경이면 무시 */ }
});

// [이벤트] click : 모바일 메뉴 열기/닫기
document.getElementById("menu-toggle").addEventListener("click", function () {
  document.getElementById("main-nav").classList.toggle("open");
});

// [이벤트] click : 다크 모드 전환
document.getElementById("theme-toggle").addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark");
  this.textContent = isDark ? "☀️" : "🌙";
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch (e) { /* 무시 */ }
});

// [이벤트] scroll : 스크롤을 내리면 '맨 위로' 버튼 보이기
const topBtn = document.getElementById("top-btn");
window.addEventListener("scroll", function () {
  if (window.scrollY > 200) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }
});

// [이벤트] click : '맨 위로' 버튼
topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
