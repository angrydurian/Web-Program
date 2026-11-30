// ===== 관심사 페이지 =====
// 사진 파일은 images 폴더에 넣고, HTML의 data-src 이름과 맞추세요.
// 관심사마다 2장: interest-game-1.jpg, interest-game-2.jpg / drum / walk

const cards = document.querySelectorAll(".interest-card");

cards.forEach(function (card) {
  const imgs = card.querySelectorAll(".interest-img");
  const imgMsg = card.querySelector(".interest-img-msg");
  let failed = 0; // 불러오지 못한 사진 수

  // [이벤트] click : 카드를 누르면 사진과 자세한 내용 열기/닫기
  card.addEventListener("click", function () {
    card.classList.toggle("open");

    // 처음 열 때만 사진 불러오기 (data-src → src)
    if (card.classList.contains("open")) {
      imgs.forEach(function (img) {
        if (!img.getAttribute("src")) img.src = img.dataset.src;
      });
    }
  });

  // [이벤트] error : 사진 파일이 없으면 숨기고, 둘 다 없으면 '사진 준비 중' 표시
  imgs.forEach(function (img) {
    img.addEventListener("error", function () {
      img.classList.add("hidden");
      failed++;
      if (failed === imgs.length) imgMsg.classList.remove("hidden");
    });
  });

  // [이벤트] mouseover / mouseout : 마우스 올리면 강조
  card.addEventListener("mouseover", function () {
    card.classList.add("hover");
  });
  card.addEventListener("mouseout", function () {
    card.classList.remove("hover");
  });

  // [이벤트] click : 좋아요 버튼
  const likeBtn = card.querySelector(".like-btn");
  const likeCount = card.querySelector(".like-count");
  likeBtn.addEventListener("click", function (e) {
    e.stopPropagation(); // 카드 열기/닫기가 같이 실행되지 않도록 막기
    likeCount.textContent = Number(likeCount.textContent) + 1;
    likeBtn.classList.add("liked");
  });
});
