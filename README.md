# Subway Local Prototype v6

## 수정사항
- 상세페이지 3x 이미지를 WebP로 최적화하여 선명도는 유지하고 용량은 줄였습니다.
- Netlify 수동 배포 10MB 제한에 걸리지 않도록 ZIP 용량을 줄였습니다.
- 알고리즘 페이지에서 footer가 2개 보이는 문제를 해결했습니다.
- 배너 클릭, 드래그, 상세페이지 이동, 주문/선물 팝업, 홈 이동 기능을 유지했습니다.

## 실행
1. 압축 해제
2. VS Code에서 폴더 열기
3. index.html을 Live Server로 실행

## Netlify 배포
압축을 푼 폴더 안의 index.html, style.css, app.js, assets 폴더를 Netlify Deploy manually 영역에 드래그하세요.


## v7 변경사항
- 메인페이지 PICK 아이템 3개 클릭 시 주문 완료 팝업이 뜨도록 추가했습니다.
- GA4 연결 시 `main_pick_order_click` 이벤트로 추적할 수 있습니다.
