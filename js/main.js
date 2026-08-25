// main.js
// 각 기능별 JS 파일에서 export한 함수를 import하여
// 한 곳에서 실행하는 메인 JavaScript 파일

// 배너 슬라이드 기능
import { initSlider } from "./slider.js";

// 알뜰 반찬
import { loadBanchan } from "./01_fetch_banchan.js";

// 어린이 반찬
import { loadKidBanchan } from "./02_fetch_kid_banchan.js";

// 신상 반찬
import { loadNewBanchan } from "./03_fetch_new_banchan.js";

// MD 추천 + 탭
import { initMdBanchan } from "./04_fetch_md_banchan.js";


// ==============================
// 각 기능 실행
// ==============================

initSlider();

loadBanchan();

loadKidBanchan();

loadNewBanchan();

initMdBanchan();