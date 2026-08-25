// 어린이 반찬
// 02_kidbanchan.json

// fetch는 비동기라 DOM이 완성된 뒤에 실행되므로
// DOMContentLoaded를 별도로 작성하지 않아도 됨

const URL =
  "https://dino-21.github.io/zipbanchan/json/02_kidbanchan.json";

//  export fetch(...)는 사용할 수 없음
//  fetch 코드를 함수로 감싼 뒤 그 함수를 export
// export = 다른 JS 파일에서 사용할 수 있도록 내보내기

export function loadKidBanchan() {

  fetch(URL)
    .then((res) => res.json())
    .then((data) => {

      // 어린이 반찬 박스 찾기
      const box = document.querySelector(".kid-banchan");

      // 혹시 남아 있을지 모를 기존 카드 제거
      const oldCards = box.querySelectorAll("a");
      oldCards.forEach((a) => a.remove());

      // JSON 데이터로 카드 생성
      data.forEach((item) => {

        const a = document.createElement("a");
        a.href = "#";

        const card = document.createElement("div");
        card.className = "product-card";

        const img = document.createElement("img");
        img.src = item.main_img;
        img.alt = item.name;

        const h4 = document.createElement("h4");
        h4.textContent = item.name;

        const p = document.createElement("p");
        p.textContent = item.description;

        const h5 = document.createElement("h5");
        h5.textContent = item.price + "원";

        // 요소 조립
        card.appendChild(img);
        card.appendChild(h4);
        card.appendChild(p);
        card.appendChild(h5);

        a.appendChild(card);
        box.appendChild(a);
      });

    })
    .catch((err) =>
      console.error("JSON 로딩 오류:", err)
    );
}