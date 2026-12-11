# 거북이 시뮬레이터 (PWA)

GLB 거북 + 무한궤도 Three.js 시뮬레이터 (관절 보행은 URDF 기반 FK/IK로 구동). 설치형 웹앱(PWA)이며 첫 방문 후 오프라인에서도 실행됩니다.

- 배포: 이 폴더 전체를 정적 호스팅(GitHub Pages 등, HTTPS)에 올립니다.
- 설치: 브라우저 주소창의 설치 아이콘 / 모바일 "홈 화면에 추가"
- 로컬 확인: `python3 -m http.server` 후 http://localhost:8000
- 파일: index.html, sw.js(오프라인 캐시), manifest.webmanifest, icons/, lib/(Three.js r128), 모델 2개(base64 GLB)
- 앱 파일을 수정하면 sw.js의 CACHE 이름(`tortoise-sim-v2`)을 올려야 갱신됩니다.
