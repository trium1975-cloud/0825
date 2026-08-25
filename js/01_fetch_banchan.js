// 알뜰반찬
// 01_banchan.json

// document.addEventListener("DOMContentLoaded", () => {}); 작성 안 해도 됨
// fetch는 비동기라 DOM이 완성된 뒤에 실행되므로 DOMContentLoaded가 필요 없음

// export fetch(...) 형태로 직접 내보낼 수 없음
// fetch 코드를 함수로 감싼 후 그 함수를 export 해야 함
// export = 다른 JS 파일에서 사용할 수 있도록 내보내기
// import = 다른 JS 파일에서 export한 것을 가져오기

export function loadBanchan() {

  fetch("https://dino-21.github.io/zipbanchan/json/01_banchan.json")
    .then((res) => res.json())
    .then((data) => {

      const box = document.querySelector(".banchan");

      data.forEach((item) => {

        box.innerHTML += `
          <a href="#">
            <div class="product-card">
              <img src="${item.main_img}" alt="${item.name}">
              <h4>${item.name}</h4>
              <p>${item.description}</p>
              <h5>${item.price}원</h5>
            </div>
          </a>
        `;

      });

    });
}