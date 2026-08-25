// 배너 슬라이드

// type="module"로 main.js를 불러오므로
// DOMContentLoaded를 별도로 작성하지 않아도 됨

// export = 배너 슬라이드 기능을 다른 JS 파일에서 사용할 수 있도록 내보내기
export function initSlider() {

  // 배너 이미지 목록
  const banners = [
    "img/banner/banner_1.png",
    "img/banner/banner_2.png",
    "img/banner/banner_3.png",
    "img/banner/banner_4.png",
    "img/banner/banner_5.png",
  ];

  let index = 0; // 현재 배너 번호

  // 3초마다 자동 변경
  setInterval(() => {

    // 다음 배너로 이동
    index++;

    // 마지막 배너 다음에는 처음으로 이동
    if (index >= banners.length) {
      index = 0;
    }

    // 이미지 변경
    document.getElementById("bannerImg").src = banners[index];

  }, 3000); // 3000ms = 3초
}