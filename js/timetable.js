// ===== 시간표 페이지 =====
// 아래 classes 배열만 고치면 시간표가 자동으로 그려집니다.
// day: 0=월 1=화 2=수 3=목 4=금 / start: 시작 교시 / length: 몇 교시 연속인지

const classes = [
  { name: "[과목명 1]", day: 0, start: 1, length: 2, room: "[강의실]", professor: "[교수님]", credit: 3, color: "#ffd6d6" },
  { name: "[과목명 2]", day: 1, start: 3, length: 2, room: "[강의실]", professor: "[교수님]", credit: 3, color: "#d6ecff" },
  { name: "[과목명 3]", day: 2, start: 5, length: 3, room: "[강의실]", professor: "[교수님]", credit: 3, color: "#d9f7d6" },
  { name: "[과목명 4]", day: 3, start: 2, length: 2, room: "[강의실]", professor: "[교수님]", credit: 3, color: "#fff3c4" },
  { name: "[과목명 5]", day: 4, start: 6, length: 2, room: "온라인", professor: "[교수님]", credit: 3, color: "#ead6ff" }
];

const DAYS = ["월", "화", "수", "목", "금"];
const PERIODS = 9; // 1~9교시
// 교시 시작 시간 (학교 기준에 맞게 수정)
const TIMES = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

const table = document.getElementById("timetable");
const info = document.getElementById("class-info");

// 표 그리기
function drawTable() {
  let html = "<thead><tr><th>교시</th>";
  DAYS.forEach(function (d, i) {
    html += '<th data-day="' + i + '">' + d + "</th>";
  });
  html += "</tr></thead><tbody>";

  for (let p = 1; p <= PERIODS; p++) {
    html += '<tr><th class="period">' + p + "<br><small>" + TIMES[p - 1] + "</small></th>";
    for (let d = 0; d < DAYS.length; d++) {
      // 이 칸이 이미 위 수업에 포함되어 있으면 건너뛰기 (rowspan)
      const covered = classes.some(function (c) {
        return c.day === d && p > c.start && p < c.start + c.length;
      });
      if (covered) continue;

      const idx = classes.findIndex(function (c) {
        return c.day === d && c.start === p;
      });
      if (idx >= 0) {
        const c = classes[idx];
        html += '<td class="class-cell" data-day="' + d + '" data-index="' + idx +
                '" rowspan="' + c.length + '" style="background:' + c.color + '">' +
                "<strong>" + c.name + "</strong><br><small>" + c.room + "</small></td>";
      } else {
        html += '<td data-day="' + d + '"></td>';
      }
    }
    html += "</tr>";
  }
  html += "</tbody>";
  table.innerHTML = html;
}

drawTable();

// 총 학점 표시
let total = 0;
classes.forEach(function (c) { total += c.credit; });
document.getElementById("total-credits").textContent = "총 " + classes.length + "과목 / " + total + "학점";

// 오늘 요일 강조 (토·일이면 강조 없음)
const todayIndex = new Date().getDay() - 1; // 월=0
if (todayIndex >= 0 && todayIndex <= 4) {
  table.querySelectorAll('[data-day="' + todayIndex + '"]').forEach(function (cell) {
    cell.classList.add("today");
  });
}

// [이벤트] mouseover : 수업 칸에 마우스를 올리면 정보 표시
table.addEventListener("mouseover", function (e) {
  const cell = e.target.closest(".class-cell");
  if (!cell) return;
  const c = classes[cell.dataset.index];
  info.innerHTML = "<strong>" + c.name + "</strong> · " + DAYS[c.day] + "요일 " +
    c.start + "~" + (c.start + c.length - 1) + "교시 · " + c.room + " · " +
    c.professor + " · " + c.credit + "학점";
  cell.classList.add("hover");
});

// [이벤트] mouseout : 마우스가 나가면 원래대로
table.addEventListener("mouseout", function (e) {
  const cell = e.target.closest(".class-cell");
  if (cell) cell.classList.remove("hover");
});

// [이벤트] change : 요일 선택하면 그 요일만 보이기
document.getElementById("day-filter").addEventListener("change", function () {
  const value = this.value;
  table.querySelectorAll("[data-day]").forEach(function (cell) {
    if (value === "all" || cell.dataset.day === value) {
      cell.classList.remove("dim");
    } else {
      cell.classList.add("dim");
    }
  });
});
