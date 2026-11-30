/* =========================================================
 *  ✏️ 내 정보 설정 — 여기만 고치면 모든 페이지에 반영됩니다
 *  (이름·학번은 실제 정보, 전화/이메일/주소/생일은 가상 정보 가능)
 * ========================================================= */
const PROFILE = {
  name: "홍길동",               // ← 실제 이름
  studentId: "20250000",        // ← 실제 학번
  school: "○○대학교",           // ← 학교 이름
  department: "컴퓨터공학과",    // ← 학과
  grade: "2학년",
  schoolUrl: "https://www.example.ac.kr",     // ← 학교 홈페이지 주소
  deptUrl: "https://www.example.ac.kr/cse",   // ← 학과 홈페이지 주소
  phone: "010-0000-0000",       // 가상 정보
  email: "hello@example.com",   // 가상 정보
  birthday: "2000-01-01",       // 가상 정보
  address: "서울특별시 ○○구 가상로 123", // 가상 정보
  roles: ["웹 개발을 배우는 학생", "사진 찍는 걸 좋아하는 사람", "새로운 것에 도전하는 사람"],
};

/* ---------- 공통 유틸 ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function toast(message) {
  let el = $(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2200);
}

/* ---------- 테마: 저장된 값 먼저 적용 ---------- */
(function applySavedTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) document.documentElement.dataset.theme = saved;
  } catch (e) { /* 저장소 사용 불가 시 무시 */ }
})();

/* =========================================================
 *  [이벤트 1] DOMContentLoaded — 페이지가 준비되면 실행
 * ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  fillProfile();
  initHeader();
  initScrollTop();
  initClock();

  // 페이지별 기능 (해당 요소가 있을 때만 실행)
  if ($("#typing")) initTyping();
  if ($("#heroPhoto")) initPhotoFallback();
  if ($(".gallery")) initGallery();
  if ($(".filter-bar")) initInterests();
  if ($(".accordion")) initAccordion();
  if ($(".timeline")) initCareer();
  if ($(".timetable")) initTimetable();
  if ($("#signupForm")) initSignup();
  if ($(".link-card")) initLinks();
});

/* ---------- PROFILE 값을 data-profile 요소에 채우기 ---------- */
function fillProfile() {
  $$("[data-profile]").forEach((el) => {
    const key = el.dataset.profile;
    if (PROFILE[key] !== undefined) el.textContent = PROFILE[key];
  });
  $$("[data-profile-href]").forEach((el) => {
    const key = el.dataset.profileHref;
    if (PROFILE[key]) el.href = PROFILE[key];
  });
  document.title = document.title.replace("{name}", PROFILE.name);
}

/* ---------- 헤더: 현재 메뉴 표시, 모바일 메뉴, 다크모드 ---------- */
function initHeader() {
  const here = location.pathname.split("/").pop() || "index.html";
  $$(".nav a").forEach((a) => {
    if (a.getAttribute("href") === here) a.classList.add("active");
  });

  // [이벤트 2] click — 모바일 메뉴 열기/닫기
  const toggle = $(".menu-toggle");
  const nav = $(".nav");
  toggle?.addEventListener("click", () => {
    nav.classList.toggle("open");
    toggle.textContent = nav.classList.contains("open") ? "✕" : "☰";
  });

  // click — 다크 모드 전환
  const themeBtn = $(".theme-toggle");
  const syncIcon = () => {
    themeBtn.textContent = document.documentElement.dataset.theme === "dark" ? "☀️" : "🌙";
  };
  if (themeBtn) {
    syncIcon();
    themeBtn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
      syncIcon();
      toast(next === "dark" ? "다크 모드로 전환했어요 🌙" : "라이트 모드로 전환했어요 ☀️");
    });
  }

  // [이벤트 3] resize — 화면이 넓어지면 모바일 메뉴 자동 닫기
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && nav?.classList.contains("open")) {
      nav.classList.remove("open");
      if (toggle) toggle.textContent = "☰";
    }
  });
}

/* ---------- [이벤트 4] scroll — 맨 위로 버튼 ---------- */
function initScrollTop() {
  const btn = document.createElement("button");
  btn.className = "to-top";
  btn.title = "맨 위로";
  btn.textContent = "↑";
  document.body.appendChild(btn);
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 300);
  });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- 푸터 시계 (setInterval) ---------- */
function initClock() {
  const el = $("#clock");
  if (!el) return;
  const tick = () => {
    el.textContent = new Date().toLocaleString("ko-KR", { dateStyle: "medium", timeStyle: "medium" });
  };
  tick();
  setInterval(tick, 1000);
}

/* =========================== 자기소개 =========================== */
function initTyping() {
  const el = $("#typing");
  let i = 0, j = 0, deleting = false;
  function step() {
    const word = PROFILE.roles[i];
    el.textContent = word.slice(0, j);
    if (!deleting && j < word.length) j++;
    else if (deleting && j > 0) j--;
    else if (!deleting) { deleting = true; return setTimeout(step, 1400); }
    else { deleting = false; i = (i + 1) % PROFILE.roles.length; }
    setTimeout(step, deleting ? 50 : 110);
  }
  step();
}

// [이벤트 5] error — 본인 사진(profile.jpg)이 없으면 기본 이미지로 대체
// [이벤트 6] dblclick — 사진 더블클릭 시 인사
function useFallback(img) {
  const swap = () => { img.src = "images/profile.svg"; };
  img.addEventListener("error", swap, { once: true });
  // 스크립트 실행 전에 이미 로딩 실패한 경우도 처리
  if (img.complete && img.naturalWidth === 0) swap();
}

function initPhotoFallback() {
  const img = $("#heroPhoto");
  useFallback(img);
  img.addEventListener("dblclick", () => toast(`안녕하세요! ${PROFILE.name}입니다 👋`));
}

/* =========================== 사진 갤러리 =========================== */
function initGallery() {
  const figures = $$(".gallery figure");
  const box = $(".lightbox");
  const boxImg = $("img", box);
  const boxCap = $("p", box);
  let current = 0;

  function show(index) {
    current = (index + figures.length) % figures.length;
    const img = $("img", figures[current]);
    boxImg.src = img.src;
    boxImg.alt = img.alt;
    boxCap.textContent = `${figures[current].querySelector("figcaption").textContent} (${current + 1}/${figures.length})`;
    box.classList.add("show");
  }
  const close = () => box.classList.remove("show");

  figures.forEach((fig, idx) => fig.addEventListener("click", () => show(idx)));
  // 본인 사진이 없으면 기본 이미지로 대체
  $$(".gallery img").forEach(useFallback);
  $(".lb-prev").addEventListener("click", (e) => { e.stopPropagation(); show(current - 1); });
  $(".lb-next").addEventListener("click", (e) => { e.stopPropagation(); show(current + 1); });
  $(".lb-close").addEventListener("click", close);
  box.addEventListener("click", (e) => { if (e.target === box) close(); });

  // [이벤트 7] keydown — ← → 로 넘기고 Esc로 닫기
  document.addEventListener("keydown", (e) => {
    if (!box.classList.contains("show")) return;
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
    if (e.key === "Escape") close();
  });
}

/* =========================== 관심사 =========================== */
function initInterests() {
  const buttons = $$(".filter-bar button");
  const cards = $$(".interest-card");

  buttons.forEach((btn) =>
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;
      cards.forEach((c) => c.classList.toggle("hidden", cat !== "all" && c.dataset.category !== cat));
    })
  );

  cards.forEach((card) => {
    // [이벤트 8, 9] mouseenter / mouseleave — 카드 강조
    card.addEventListener("mouseenter", () => card.classList.add("hover"));
    card.addEventListener("mouseleave", () => card.classList.remove("hover"));
  });

  $$(".like-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      const liked = btn.classList.toggle("liked");
      const count = $("b", btn);
      count.textContent = Number(count.textContent) + (liked ? 1 : -1);
    })
  );
}

/* =========================== 학과소개 =========================== */
function initAccordion() {
  $$(".accordion-head").forEach((head) =>
    head.addEventListener("click", () => {
      const item = head.parentElement;
      const wasOpen = item.classList.contains("open");
      $$(".accordion-item").forEach((i) => i.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    })
  );

  // 숫자 카운트업 애니메이션
  $$(".stat b[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    let n = 0;
    const timer = setInterval(() => {
      n += Math.ceil(target / 40);
      if (n >= target) { n = target; clearInterval(timer); }
      el.textContent = n + (el.dataset.suffix || "");
    }, 30);
  });
}

/* =========================== 경력 =========================== */
function initCareer() {
  const items = $$(".tl-item, .skill-bar span");
  function reveal() {
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight - 60) {
        el.classList.add("visible");
        if (el.dataset.level) el.style.width = el.dataset.level + "%";
      }
    });
  }
  // scroll — 화면에 들어온 항목을 나타나게 함
  window.addEventListener("scroll", reveal);
  reveal();
}

/* =========================== 시간표 =========================== */
function initTimetable() {
  const cells = $$(".timetable td.class");
  const detail = $(".course-detail");

  cells.forEach((cell) => {
    cell.style.background = cell.dataset.color;
    // mouseover / mouseout — 같은 과목 칸 함께 강조
    cell.addEventListener("mouseover", () => {
      cells.forEach((c) => {
        const same = c.dataset.course === cell.dataset.course;
        c.classList.toggle("hl", same);
        c.classList.toggle("dim", !same);
      });
    });
    cell.addEventListener("mouseout", () => cells.forEach((c) => c.classList.remove("hl", "dim")));
    // click — 과목 상세 정보 표시
    cell.addEventListener("click", () => {
      detail.innerHTML = `<h3>📘 ${cell.dataset.course}</h3>
        <p>교수: ${cell.dataset.prof} · 강의실: ${cell.dataset.room} · 학점: ${cell.dataset.credit}</p>`;
    });
  });

  // 총 학점 계산
  const credits = {};
  cells.forEach((c) => (credits[c.dataset.course] = Number(c.dataset.credit)));
  $("#totalCredit").textContent = Object.values(credits).reduce((a, b) => a + b, 0);
  $("#courseCount").textContent = Object.keys(credits).length;
}

/* =========================== 회원가입 =========================== */
function initSignup() {
  const form = $("#signupForm");
  const f = form.elements;

  const setMsg = (name, text, ok) => {
    const msg = $(`#msg-${name}`);
    if (msg) { msg.textContent = text; msg.className = "msg " + (ok ? "ok" : "err"); }
    const input = f[name];
    if (input && input.classList) {
      input.classList.toggle("invalid", !ok);
      input.classList.toggle("valid", ok && text !== "");
    }
    return ok;
  };

  const rules = {
    userId: () => /^[a-z0-9]{4,12}$/.test(f.userId.value)
      ? setMsg("userId", "사용 가능한 아이디입니다.", true)
      : setMsg("userId", "영문 소문자/숫자 4~12자로 입력하세요.", false),
    password: () => f.password.value.length >= 8
      ? setMsg("password", "", true)
      : setMsg("password", "비밀번호는 8자 이상이어야 합니다.", false),
    password2: () => f.password2.value && f.password2.value === f.password.value
      ? setMsg("password2", "비밀번호가 일치합니다.", true)
      : setMsg("password2", "비밀번호가 일치하지 않습니다.", false),
    name: () => f.name.value.trim().length >= 2
      ? setMsg("name", "", true)
      : setMsg("name", "이름을 2자 이상 입력하세요.", false),
    email: () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value)
      ? setMsg("email", "", true)
      : setMsg("email", "올바른 이메일 형식이 아닙니다.", false),
    phone: () => /^01[0-9]-\d{3,4}-\d{4}$/.test(f.phone.value)
      ? setMsg("phone", "", true)
      : setMsg("phone", "010-0000-0000 형식으로 입력하세요.", false),
    gender: () => f.gender.value
      ? setMsg("gender", "", true)
      : setMsg("gender", "성별을 선택하세요.", false),
    interests: () => $$('input[name="interests"]:checked').length > 0
      ? setMsg("interests", "", true)
      : setMsg("interests", "관심 분야를 1개 이상 선택하세요.", false),
    agree: () => f.agree.checked
      ? setMsg("agree", "", true)
      : setMsg("agree", "약관에 동의해야 가입할 수 있습니다.", false),
  };

  // focus / blur — 입력칸에 들어가면 라벨 강조, 나가면 검사
  $$("input, select, textarea", form).forEach((el) => {
    el.addEventListener("focus", () => el.closest(".field")?.classList.add("focused"));
    el.addEventListener("blur", () => {
      el.closest(".field")?.classList.remove("focused");
      if (rules[el.name] && el.type !== "radio" && el.type !== "checkbox") rules[el.name]();
    });
  });

  // input — 실시간: 비밀번호 강도, 글자 수, 전화번호 하이픈
  f.password.addEventListener("input", () => {
    const v = f.password.value;
    let score = 0;
    if (v.length >= 8) score++;
    if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
    if (/\d/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    const bar = $(".strength span");
    const colors = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#16a34a"];
    const labels = ["매우 약함", "약함", "보통", "강함", "매우 강함"];
    bar.style.width = (score + 1) * 20 + "%";
    bar.style.background = colors[score];
    $("#strengthText").textContent = v ? `비밀번호 강도: ${labels[score]}` : "";
    if (f.password2.value) rules.password2();
  });

  f.intro.addEventListener("input", () => {
    $("#introCount").textContent = `${f.intro.value.length} / 200`;
  });

  f.phone.addEventListener("input", () => {
    const d = f.phone.value.replace(/\D/g, "").slice(0, 11);
    f.phone.value = d.length < 4 ? d : d.length < 8 ? `${d.slice(0, 3)}-${d.slice(3)}` : `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
  });

  // range — 만족도 값 표시
  f.level.addEventListener("input", () => { $("#levelValue").textContent = f.level.value; });

  // change — 라디오/체크박스/셀렉트/파일/색상 선택이 바뀔 때
  $$('input[name="gender"]').forEach((r) => r.addEventListener("change", rules.gender));
  $$('input[name="interests"]').forEach((c) => c.addEventListener("change", rules.interests));
  f.agree.addEventListener("change", () => { rules.agree(); f.submitBtn.disabled = !f.agree.checked; });
  f.grade.addEventListener("change", () => toast(`${f.grade.value}을(를) 선택했어요.`));
  f.color.addEventListener("change", () => {
    document.documentElement.style.setProperty("--primary", f.color.value);
    toast("테마 색상을 바꿨어요 🎨");
  });
  f.avatar.addEventListener("change", () => {
    const file = f.avatar.files[0];
    const preview = $("#avatarPreview");
    if (file) {
      preview.src = URL.createObjectURL(file);
      preview.style.display = "block";
    }
  });

  // submit — 전체 검사 후 결과 출력 (실제 서버 전송은 하지 않음)
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const allOk = Object.values(rules).map((fn) => fn()).every(Boolean);
    if (!allOk) {
      toast("입력 내용을 다시 확인해 주세요 ⚠️");
      $(".invalid", form)?.focus();
      return;
    }
    const interests = $$('input[name="interests"]:checked').map((c) => c.value).join(", ");
    $(".result dl").innerHTML = `
      <dt>아이디</dt><dd>${escapeHtml(f.userId.value)}</dd>
      <dt>이름</dt><dd>${escapeHtml(f.name.value)}</dd>
      <dt>이메일</dt><dd>${escapeHtml(f.email.value)}</dd>
      <dt>전화번호</dt><dd>${escapeHtml(f.phone.value)}</dd>
      <dt>생년월일</dt><dd>${escapeHtml(f.birth.value || "-")}</dd>
      <dt>성별</dt><dd>${escapeHtml(f.gender.value)}</dd>
      <dt>학년</dt><dd>${escapeHtml(f.grade.value)}</dd>
      <dt>관심 분야</dt><dd>${escapeHtml(interests)}</dd>
      <dt>코딩 실력</dt><dd>${f.level.value} / 10</dd>
      <dt>좋아하는 색</dt><dd><span style="display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:middle;background:${f.color.value}"></span> ${f.color.value}</dd>
      <dt>자기소개</dt><dd>${escapeHtml(f.intro.value || "-")}</dd>`;
    $(".result").classList.add("show");
    $(".result").scrollIntoView({ behavior: "smooth" });
    toast(`${f.name.value}님, 가입을 환영합니다! 🎉`);
  });

  // reset — 초기화 시 메시지/스타일도 지우기
  form.addEventListener("reset", () => {
    setTimeout(() => {
      $$(".msg", form).forEach((m) => (m.textContent = ""));
      $$(".invalid, .valid", form).forEach((el) => el.classList.remove("invalid", "valid"));
      $(".strength span").style.width = "0";
      $("#strengthText").textContent = "";
      $("#introCount").textContent = "0 / 200";
      $("#levelValue").textContent = f.level.value;
      $("#avatarPreview").style.display = "none";
      $(".result").classList.remove("show");
      f.submitBtn.disabled = true;
      document.documentElement.style.removeProperty("--primary");
      toast("입력 내용을 초기화했어요.");
    });
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* =========================== 링크 =========================== */
function initLinks() {
  // contextmenu — 우클릭 시 주소 복사
  $$(".link-card").forEach((card) => {
    card.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      navigator.clipboard?.writeText(card.href).then(
        () => toast("링크 주소를 복사했어요 📋"),
        () => toast(card.href)
      );
    });
  });
}
