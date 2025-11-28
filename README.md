# P5.js 작품 모음

P5.js를 활용한 인터랙티브 아트 작품 모음 포트폴리오입니다.

## 🎨 작품 소개

### Week 1 - Geometric Pattern

기하학적 패턴과 도형을 활용한 정적 작품

### Week 2 - Interactive Character

마우스와 키보드 입력에 반응하는 인터랙티브 캐릭터

- 🖱️ 마우스: 눈동자가 마우스를 따라갑니다
- 🖱️ 클릭: 입 벌리기
- ⌨️ 스페이스바: 깜빡이기
- ⌨️ B키: 배경색 변경
- ⌨️ H키: 머리색 변경
- ⌨️ G키: 그라데이션 모드 ON/OFF

### Week 3 - Interactive Character (Extended)

Week 2의 확장 버전

### Week 4 - Animated Geometry

애니메이션과 색상 변화가 추가된 기하학적 패턴

## 🚀 GitHub Pages 배포 방법

1. GitHub에 저장소를 생성합니다
2. 프로젝트 파일들을 push 합니다:

```bash
git init
git add .
git commit -m "Initial commit: P5.js portfolio"
git branch -M main
git remote add origin https://github.com/username/repository-name.git
git push -u origin main
```

3. GitHub 저장소 설정에서 Pages를 활성화합니다:

   - Settings > Pages
   - Source: Deploy from a branch
   - Branch: main / root
   - Save

4. 몇 분 후 `https://username.github.io/repository-name/` 에서 확인할 수 있습니다

## 📁 프로젝트 구조

```
p5js-practice/
├── index.html              # 메인 HTML 파일
├── styles.css              # 스타일시트
├── main.js                 # 메인 JavaScript (p5 인스턴스 초기화)
├── sketches/               # p5.js 스케치 파일들
│   ├── week1-sketch.js
│   ├── week2-sketch.js
│   ├── week3-sketch.js
│   └── week4-sketch.js
├── week1/                  # 원본 작품 파일들
│   └── week1.js
├── week2/
│   └── week2.js
├── week3/
│   └── week3.js
└── week4/
    └── week4.js
```

## 🛠️ 기술 스택

- HTML5
- CSS3
- JavaScript (ES6+)
- P5.js (v1.7.0)

## 📱 반응형 디자인

모바일, 태블릿, 데스크톱 모든 디바이스에서 최적화된 경험을 제공합니다.

## 📄 라이선스

이 프로젝트는 교육 목적으로 제작되었습니다.
