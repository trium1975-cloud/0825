// 신상 반찬
// 03_newbanchan.json

// fetch는 비동기라 DOM이 완성된 뒤에 실행되므로
// DOMContentLoaded를 별도로 작성하지 않아도 됨

// async/await 방식으로 JSON 데이터 가져오기

// export = 이 함수를 다른 JS 파일에서 사용할 수 있도록 내보내기
export async function loadNewBanchan() {

  const res = await fetch(
    "https://dino-21.github.io/zipbanchan/json/03_newbanchan.json"
  );

  const data = await res.json();

  const box = document.querySelector(".new-banchan");

  // JSON 데이터로 카드 생성
  data.forEach((item) => {

    const a = document.createElement("a");
    a.href = "#";

    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${item.main_img}" alt="${item.name}">
      <h4>${item.name}</h4>
      <p>${item.description}</p>
      <h5>${item.price}원</h5>
    `;

    a.appendChild(card);
    box.appendChild(a);
  });
}

//  여기서는 실행하지 않음
// loadNewBanchan();
//
// main.js에서 import한 후 실행