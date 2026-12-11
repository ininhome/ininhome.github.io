// ============================================================
//  상품 목록 (쿠팡 파트너스 링크)
//  - editor.html 에서 편하게 추가/삭제/편집한 뒤
//    "data.js 다운로드" 버튼으로 받은 파일로 이 파일을 바꿔주세요.
//  - 직접 고쳐도 됩니다. 항목 하나 = { ... } 한 덩어리
//    no    : 번호 (영상에서 말하는 번호)
//    name  : 상품 이름
//    link  : 쿠팡 파트너스 링크
//    image : (선택) 상품 이미지 주소. 비워두면 번호만 크게 보여요
//    memo  : (선택) 한 줄 설명. 예) "거실 영상 / 12월 11일"
// ============================================================
window.SITE = {
  instagram: "inin__home",
  name: "inin home",
  bio: "영상 속 제품, 번호로 찾아보세요 🏠",
  email: "richinme@naver.com",
  profileImage: "profile.jpg",
  goatcounter: ""   // 방문 통계(GoatCounter) 코드. 예: "ininhome"
};

window.PRODUCTS = [
  { no: 1, name: "페르디가오 닭정육 닭다리살 2kg", link: "https://link.coupang.com/a/joCReWPe9Y", image: "https://img1c.coupangcdn.com/image/affiliate/banner/56d036ca124d1e1eef9356ffd0fde0ed@2x.jpg", memo: "" }
];
