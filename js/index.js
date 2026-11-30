// ===== 자기소개 페이지 =====

// 시간대에 따라 인사말 바꾸기
const hour = new Date().getHours();
let greeting;
if (hour < 12) {
  greeting = "좋은 아침이에요! ☀️";
} else if (hour < 18) {
  greeting = "좋은 오후예요! 🌤️";
} else {
  greeting = "좋은 저녁이에요! 🌙";
}
document.getElementById("greeting").textContent = greeting;

// 타이핑 효과 (문장은 자유롭게 바꾸세요)
const typingText = "한성대학교 AI·SW학과 26학번 강한수입니다.";
const typingEl = document.getElementById("typing");
let index = 0;
const timer = setInterval(function () {
  typingEl.textContent = typingText.slice(0, index + 1);
  index++;
  if (index >= typingText.length) {
    clearInterval(timer);
  }
}, 80);

// [이벤트] click : 더 보기 / 접기
document.getElementById("more-btn").addEventListener("click", function () {
  const more = document.getElementById("more-text");
  more.classList.toggle("hidden");
  this.textContent = more.classList.contains("hidden") ? "더 보기 ▼" : "접기 ▲";
});

// [이벤트] error : 프로필 사진 파일이 없으면 대체 표시
document.getElementById("hero-photo").addEventListener("error", function () {
  this.classList.add("no-image");
  this.alt = "사진 없음";
});
