// ===== 학과소개 페이지 (아코디언) =====

const titles = document.querySelectorAll(".acc-title");

titles.forEach(function (title) {
  // [이벤트] click : 제목을 누르면 내용 펼치기 (하나만 열리게)
  title.addEventListener("click", function () {
    const item = title.parentElement;
    const wasOpen = item.classList.contains("open");

    // 모두 닫고
    document.querySelectorAll(".acc-item").forEach(function (other) {
      other.classList.remove("open");
    });

    // 누른 것이 닫혀 있었으면 열기
    if (!wasOpen) {
      item.classList.add("open");
    }
  });
});
