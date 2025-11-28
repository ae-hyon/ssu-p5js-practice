const week3Sketch = (p) => {
  let eyeX = 0;
  let eyeY = -20;
  let mouthOpen = false;
  let blinkState = false;
  let bgColorIndex = 0;
  let hairColorIndex = 0;
  let dynamicBgMode = false;

  p.setup = function () {
    p.createCanvas(600, 400);
    p.smooth();
  };

  p.draw = function () {
    // ----- palette
    let bg;
    if (dynamicBgMode) {
      // 마우스 위치에 따라 배경색 그라데이션
      const hueValue = p.map(p.mouseX, 0, p.width, 0, 360);
      const satValue = p.map(p.mouseY, 0, p.height, 50, 100);
      p.colorMode(p.HSB);
      bg = p.color(hueValue, satValue, 90);
      p.colorMode(p.RGB);
    } else {
      // 배경색 선택
      if (bgColorIndex === 0) {
        bg = p.color("#E9A93C");
      } else if (bgColorIndex === 1) {
        bg = p.color("#FF6B9D");
      } else if (bgColorIndex === 2) {
        bg = p.color("#C9E4DE");
      } else if (bgColorIndex === 3) {
        bg = p.color("#FFA07A");
      } else {
        bg = p.color("#B0E0E6");
      }
    }

    // 머리색 선택
    let hair;
    if (hairColorIndex === 0) {
      hair = p.color("#9B6950");
    } else if (hairColorIndex === 1) {
      hair = p.color("#2C1810");
    } else if (hairColorIndex === 2) {
      hair = p.color("#E6BE8A");
    } else if (hairColorIndex === 3) {
      hair = p.color("#FF6B9D");
    } else {
      hair = p.color("#4A90E2");
    }

    const skin = p.color("#FFFFFF");
    const pink = p.color("#F8A7B2");
    const beige = p.color("#FCF7F0");
    const tshirt = p.color("#F4FF92");

    p.background(bg);

    const centerX = p.width / 2;
    const centerY = p.height / 2;
    const faceRadius = 130;
    const earRadius = 30;
    const eyeRadius = 12;
    const cheekRadius = 25;
    const hairArcStartLine = centerY - 10 - faceRadius / 2;

    p.noStroke();

    // ----- 뒷머리
    p.fill(hair);
    p.rectMode(p.CORNER);
    p.rect(
      centerX - (faceRadius * 2) / 2,
      hairArcStartLine,
      faceRadius * 2,
      400
    );

    // ----- 목
    p.fill(beige);
    const neckWidth = 60;
    const neckHeight = 70;
    const neckY = centerY + 80;
    p.rectMode(p.CENTER);
    p.rect(centerX, neckY + 40, neckWidth, neckHeight);

    // ----- 몸통 (티셔츠)
    p.fill(tshirt);
    const bodyY = centerY + 210;
    p.arc(
      centerX,
      bodyY,
      faceRadius * 2 + 20,
      faceRadius * 2 - 60,
      p.PI,
      p.TWO_PI
    );

    // ----- 얼굴 원
    p.fill(skin);
    p.ellipse(centerX, centerY - 40, faceRadius * 2, faceRadius * 2);

    // ----- 귀
    p.ellipse(centerX - faceRadius, centerY - 40, earRadius * 2, earRadius * 2);
    p.ellipse(centerX + faceRadius, centerY - 40, earRadius * 2, earRadius * 2);

    // ----- 머리 (반원)
    p.fill(hair);
    p.arc(
      centerX,
      centerY - 10 - faceRadius / 2,
      faceRadius * 2,
      faceRadius * 2,
      p.PI,
      p.TWO_PI
    );

    p.fill(skin);

    p.triangle(
      centerX,
      hairArcStartLine - 60,
      centerX - 40,
      centerY - 10,
      centerX + 40,
      centerY - 30
    );
    p.triangle(
      centerX - 30,
      hairArcStartLine - 40,
      centerX - 80,
      centerY - 10,
      centerX - 20,
      centerY - 30
    );
    p.triangle(
      centerX - 80,
      hairArcStartLine - 20,
      centerX - 120,
      centerY - 10,
      centerX - 70,
      centerY - 30
    );
    p.triangle(
      centerX + 30,
      hairArcStartLine - 40,
      centerX + 80,
      centerY - 10,
      centerX + 20,
      centerY - 30
    );
    p.triangle(
      centerX + 80,
      hairArcStartLine - 20,
      centerX + 120,
      centerY - 10,
      centerX + 70,
      centerY - 30
    );

    // ----- 눈 (마우스 따라가기 + 깜빡임)
    p.fill(0);
    if (blinkState) {
      // 깜빡일 때는 선으로 표현
      p.stroke(0);
      p.strokeWeight(3);
      p.line(centerX - 46, centerY + eyeY, centerX - 34, centerY + eyeY);
      p.line(centerX + 34, centerY + eyeY, centerX + 46, centerY + eyeY);
      p.noStroke();
    } else {
      // 눈동자가 마우스 위치 따라가기
      p.circle(centerX - 40 + eyeX, centerY + eyeY, eyeRadius * 2);
      p.circle(centerX + 40 + eyeX, centerY + eyeY, eyeRadius * 2);
    }

    // ----- 코
    p.fill(0);
    p.circle(centerX, centerY - 10, 4);

    // ----- 입 (클릭하면 벌어짐)
    p.noFill();
    p.stroke(0);
    p.strokeWeight(3);
    if (mouthOpen) {
      // 입 벌림
      p.ellipse(centerX, centerY + 20, 40, 50);
    } else {
      // 일반 미소
      p.arc(centerX, centerY + 10, 60, 40, 0.15 * p.PI, 0.85 * p.PI);
    }

    // ----- 볼터치
    p.noStroke();
    p.fill(pink);
    p.circle(centerX - 70, centerY + 5, cheekRadius * 2);
    p.circle(centerX + 70, centerY + 5, cheekRadius * 2);

    // ----- 손
    p.fill(beige);
    p.circle(centerX - 95, bodyY + 30, 40);
    p.circle(centerX + 95, bodyY + 30, 40);
  };

  p.mouseMoved = function () {
    // 마우스 위치에 따라 눈동자 이동
    const centerX = p.width / 2;
    const centerY = p.height / 2;

    let dx = p.mouseX - centerX;
    let dy = p.mouseY - (centerY - 20);

    // 눈동자 이동 범위 제한
    const maxMove = 16;
    eyeX = p.constrain(dx / 30, -maxMove, maxMove);
    eyeY = p.constrain(dy / 30 - 20, -28, -12);
  };

  p.mousePressed = function () {
    // 마우스 클릭 시 입 벌리기
    mouthOpen = true;
  };

  p.mouseReleased = function () {
    // 마우스 떼면 입 다물기
    mouthOpen = false;
  };

  p.keyPressed = function () {
    // 스페이스바: 깜빡이기
    if (p.key === " ") {
      blinkState = true;
    }

    // B키: 배경색 변경
    if (p.key === "b" || p.key === "B") {
      bgColorIndex = bgColorIndex + 1;
      if (bgColorIndex >= 5) {
        bgColorIndex = 0;
      }
    }

    // H키: 머리색 변경
    if (p.key === "h" || p.key === "H") {
      hairColorIndex = hairColorIndex + 1;
      if (hairColorIndex >= 5) {
        hairColorIndex = 0;
      }
    }

    // G키: 그라데이션 모드 토글
    if (p.key === "g" || p.key === "G") {
      dynamicBgMode = !dynamicBgMode;
    }
  };

  p.keyReleased = function () {
    // 스페이스바를 떼면 눈 뜨기
    if (p.key === " ") {
      blinkState = false;
    }
  };
};
