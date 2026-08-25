// MD 추천 + 탭
// 04_mdbanchan.json + multi tab

// export = 이 기능 전체를 다른 JS 파일에서 사용할 수 있도록 내보내기
export function initMdBanchan() {

  // MD 상품 카드 생성 함수
  function createMdCard(item) {

    const a = document.createElement("a");
    a.href = "#";

    const card = document.createElement("div");
    card.className = "md-card";

    card.innerHTML = `
      <img src="${item.main_img}" alt="${item.name}">
      <h4>${item.name}</h4>
      <p>${item.description}</p>
      <h5>${item.price}원</h5>
    `;

    a.appendChild(card);

    return a;
  }


  // 카테고리에 맞는 상품만 화면에 출력
  function renderCategory(data, category, section) {

    // 기존에 출력된 MD 상품 카드 제거
    section
      .querySelectorAll(".md-card")
      .forEach((el) => el.parentElement.remove());

    // 선택한 카테고리 상품만 필터링해서 출력
    data
      .filter((item) => item.category === category)
      .forEach((item) => {

        section.appendChild(createMdCard(item));

      });
  }


  // 선택된 탭에 active 클래스 적용
  function setActive(liList, activeLi) {

    liList.forEach((li) => {
      li.classList.remove("active");
    });

    activeLi.classList.add("active");
  }


  // ============================
  //         DOM 선택
  // ============================

  const mdSection = document.querySelector(".md-banchan");

  const liList = mdSection.querySelectorAll("ul li");


  // 탭과 JSON category 연결
  const categories = [
    "bibim",
    "soup",
    "kid",
    "bokkeum",
    "muchim",
    "main",
    "jorim",
  ];


  // ============================
  //         JSON 로딩
  // ============================

  fetch("https://dino-21.github.io/zipbanchan/json/04_mdbanchan.json")

    .then((res) => res.json())

    .then((data) => {

      // 초기 화면
      // 첫 번째 탭 활성화
      setActive(liList, liList[0]);

      // 비빔밥 상품 출력
      renderCategory(data, "bibim", mdSection);


      // 각 탭에 이벤트 등록
      liList.forEach((li, index) => {

        const aTag = li.querySelector("a");

        aTag.addEventListener("mouseover", (e) => {

          // a 태그 기본 이동 막기
          e.preventDefault();

          // 선택된 탭 활성화
          setActive(liList, li);

          // 선택된 카테고리 상품 출력
          renderCategory(
            data,
            categories[index],
            mdSection
          );

        });
      });

    })

    .catch((err) => {
      console.error("MD 반찬 JSON 로딩 오류:", err);
    });
}