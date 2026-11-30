// ===== 하는 일 · 경력 페이지 =====

// 두 날짜 사이의 기간을 "N년 N개월"로 계산
function calcPeriod(start, end) {
  let months = (end.getFullYear() - start.getFullYear()) * 12 +
               (end.getMonth() - start.getMonth());
  if (end.getDate() < start.getDate()) {
    months--;
  }
  if (months < 0) months = 0;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (years === 0) return rest + "개월";
  if (rest === 0) return years + "년";
  return years + "년 " + rest + "개월";
}

function formatDate(d) {
  return d.getFullYear() + "." + String(d.getMonth() + 1).padStart(2, "0");
}

const items = document.querySelectorAll(".timeline-item");

items.forEach(function (item) {
  // 기간 자동 계산해서 표시
  const start = new Date(item.dataset.start);
  // 종료일은 그날까지 포함해서 계산 (+1일)
  const end = item.dataset.end
    ? new Date(new Date(item.dataset.end).getTime() + 24 * 60 * 60 * 1000)
    : new Date();
  const endText = item.dataset.end ? formatDate(new Date(item.dataset.end)) : "현재";
  item.querySelector(".tl-period").textContent =
    formatDate(start) + " ~ " + endText + " (" + calcPeriod(start, end) + ")";

  // [이벤트] click : 항목을 누르면 상세 내용 열기/닫기
  item.addEventListener("click", function () {
    item.classList.toggle("open");
  });
});
