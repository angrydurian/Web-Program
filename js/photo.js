// ===== 사진 페이지 =====

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalCaption = document.getElementById("modal-caption");

const photos = document.querySelectorAll(".photo-item");

photos.forEach(function (item) {
  const img = item.querySelector("img");

  // [이벤트] mouseover : 마우스를 올리면 설명 보이기
  item.addEventListener("mouseover", function () {
    item.classList.add("hover");
  });

  // [이벤트] mouseout : 마우스가 나가면 설명 숨기기
  item.addEventListener("mouseout", function () {
    item.classList.remove("hover");
  });

  // [이벤트] click : 사진 크게 보기
  item.addEventListener("click", function () {
    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modalCaption.textContent = img.dataset.caption;
    modal.classList.remove("hidden");
  });

  // [이벤트] error : 사진 파일이 없을 때 대체 표시
  img.addEventListener("error", function () {
    img.classList.add("no-image");
  });
});

function closeModal() {
  modal.classList.add("hidden");
}

// [이벤트] click : 닫기 버튼 / 바깥 배경 클릭 시 닫기
document.getElementById("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    closeModal();
  }
});

// [이벤트] keydown : ESC 키로 닫기
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeModal();
  }
});
