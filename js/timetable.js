// ===== 시간표 페이지 =====
// 아래 classes 배열만 고치면 시간표가 자동으로 그려집니다.
// day: 0=월 1=화 2=수 3=목 4=금 5=토 / start: 시작 교시 / length: 몇 교시 연속인지

const classes = [
  // 평일 근무 (work: true 는 과목 수·학점 계산에서 빠집니다)
  { name: "💼 근무", day: 0, start: 1, length: 9, room: "08:00~17:00", professor: "뷰웍스 품질관리팀", credit: 0, color: "#eceee8", work: true },
  { name: "💼 근무", day: 1, start: 1, length: 9, room: "08:00~17:00", professor: "뷰웍스 품질관리팀", credit: 0, color: "#eceee8", work: true },
  { name: "💼 근무", day: 2, start: 1, length: 9, room: "08:00~17:00", professor: "뷰웍스 품질관리팀", credit: 0, color: "#eceee8", work: true },
  { name: "💼 근무", day: 3, start: 1, length: 9, room: "08:00~17:00", professor: "뷰웍스 품질관리팀", credit: 0, color: "#eceee8", work: true },
  { name: "💼 근무", day: 4, start: 1, length: 9, room: "08:00~17:00", professor: "뷰웍스 품질관리팀", credit: 0, color: "#eceee8", work: true },
  // 토요일 수업
  { name: "대학생활길라잡이 II (Q)", day: 5, start: 3, length: 1, room: "10:00~11:00", professor: "황영아 교수님", credit: 1, color: "#e3f5d0" },
  { name: "C프로그래밍 (N)", day: 5, start: 4, length: 1, room: "11:00~12:00", professor: "윤성림 교수님", credit: 3, color: "#d6ecff" },
  { name: "AI와 SW 기초 (Z)", day: 5, start: 8, length: 1, room: "15:00~16:00", professor: "장혜주 교수님", credit: 3, color: "#ffe9c7" }
];

const DAYS = ["월", "화", "수", "목", "금", "토"];
const PERIODS = 10; // 1~10교시 (08:00 ~ 17:00 시작)
// 교시 시작 시간 (학교 기준에 맞게 수정)
const TIMES = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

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
let count = 0;
classes.forEach(function (c) {
  if (c.work) return; // 근무는 과목에서 제외
  total += c.credit;
  count++;
});
document.getElementById("total-credits").textContent = "총 " + count + "과목 / " + total + "학점";

// 오늘 요일 강조 (일요일이면 강조 없음)
const todayIndex = new Date().getDay() - 1; // 월=0
if (todayIndex >= 0 && todayIndex <= 5) {
  table.querySelectorAll('[data-day="' + todayIndex + '"]').forEach(function (cell) {
    cell.classList.add("today");
  });
}

// [이벤트] mouseover : 수업 칸에 마우스를 올리면 정보 표시
table.addEventListener("mouseover", function (e) {
  const cell = e.target.closest(".class-cell");
  if (!cell) return;
  const c = classes[cell.dataset.index];
  if (c.work) {
    info.innerHTML = "<strong>" + c.name + "</strong> · " + DAYS[c.day] + "요일 " + c.room + " · " + c.professor;
    cell.classList.add("hover");
    return;
  }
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
