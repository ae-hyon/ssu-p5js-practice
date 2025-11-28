const week4Sketch = (p) => {
  let baseColors = {};

  p.setup = function () {
    p.createCanvas(600, 400);

    // 기본 색상 정의
    baseColors.orange = p.color(246, 134, 24);
    baseColors.yellow = p.color(253, 205, 83);
    baseColors.darkOrange = p.color(250, 186, 25);
    baseColors.red = p.color(209, 69, 62);
    baseColors.brown = p.color(86, 75, 66);
  };

  p.draw = function () {
    p.background(255);
    p.noStroke();

    let waveOffset = p.sin(p.frameCount * 0.02) * 10;

    // 배경 삼각형 패턴 밴드
    for (let i = 0; i < 10; i++) {
      let yPos = 360 - i * 40;
      let xOffset = i % 2 === 0 ? 0 : -6;
      xOffset += waveOffset * (i % 2 === 0 ? 1 : -1);

      // 색상 변화
      let alpha = p.map(p.sin(p.frameCount * 0.03 + i * 0.5), -1, 1, 30, 80);
      drawTriangleBand(
        xOffset,
        yPos,
        p.width,
        40,
        6,
        p.color(86, 75, 66, alpha)
      );
    }

    // 좌하단 라운드 반원 블록
    let blockY = 200 + p.sin(p.frameCount * 0.03) * 15;
    p.fill(baseColors.orange);
    p.rect(-50, blockY, 200, 250, 100, 100, 0, 0);

    // 우하단 동심원
    p.push();
    p.translate(450, 450);
    p.rotate(p.frameCount * 0.01);
    p.translate(-450, -450);

    let pulse = p.sin(p.frameCount * 0.05) * 20;

    p.fill(baseColors.yellow);
    p.ellipse(450, 450, 400 + pulse, 400 + pulse);
    p.fill(baseColors.darkOrange);
    p.ellipse(450, 450, 340 + pulse * 0.8, 340 + pulse * 0.8);
    p.fill(baseColors.orange);
    p.ellipse(450, 450, 260 + pulse * 0.6, 260 + pulse * 0.6);
    p.fill(baseColors.red);
    p.ellipse(450, 450, 180 + pulse * 0.4, 180 + pulse * 0.4);
    p.pop();

    // 좌중앙 원
    let leftCircleSize = 150 + p.sin(p.frameCount * 0.04) * 20;
    let leftCircleColor = p.lerpColor(
      baseColors.yellow,
      baseColors.orange,
      p.map(p.sin(p.frameCount * 0.03), -1, 1, 0, 1)
    );
    p.fill(leftCircleColor);
    p.ellipse(150, 150, leftCircleSize, leftCircleSize);

    // 중앙 하단 원
    let centerY = 280 + p.cos(p.frameCount * 0.025) * 20;
    let centerSize = 120 + p.sin(p.frameCount * 0.06) * 15;
    let centerColor = p.lerpColor(
      baseColors.red,
      baseColors.orange,
      p.map(p.cos(p.frameCount * 0.04), -1, 1, 0, 1)
    );
    p.fill(centerColor);
    p.ellipse(350, centerY, centerSize, centerSize);

    // U자 라인들
    p.strokeWeight(2);
    p.noFill();

    p.push();
    p.translate(300, 50);
    p.rotate(p.sin(p.frameCount * 0.02) * 0.1);
    p.translate(-300, -50);
    drawVerticalU(300, 50, 150, 40, 10, 6, baseColors.brown, 2);
    p.pop();

    // 반원 U 라인들
    let uScale1 = 1 + p.sin(p.frameCount * 0.03) * 0.15;
    p.push();
    p.translate(300, 50);
    p.scale(uScale1);
    p.translate(-300, -50);
    drawULines(300, 50, 100, 10, 8, 2, baseColors.brown);
    p.pop();

    let uScale2 = 1 + p.cos(p.frameCount * 0.04) * 0.15;
    p.push();
    p.translate(450, 200);
    p.scale(uScale2);
    p.translate(-450, -200);
    drawULines(450, 200, 70, 10, 8, 2, baseColors.brown);
    p.pop();
  };

  function drawTriangleBand(x, y, bandWidth, bandHeight, size, col) {
    p.push();
    p.noStroke();
    p.fill(col);
    let step = size;
    let up = true;
    for (let i = x; i < x + bandWidth + step; i += step) {
      if (up) {
        p.triangle(
          i,
          y + bandHeight,
          i + step / 2,
          y,
          i + step,
          y + bandHeight
        );
      } else {
        p.triangle(i, y, i + step / 2, y + bandHeight, i + step, y);
      }
      up = !up;
    }
    p.pop();
  }

  function drawULines(x, y, radius, count, gap, weight, col) {
    p.push();
    p.stroke(col);
    p.strokeWeight(weight);
    p.noFill();
    for (let i = 0; i < count; i++) {
      let r = radius + i * gap;
      p.beginShape();
      for (let a = 0; a <= p.PI; a += 0.04) {
        let px = x + p.cos(a) * r;
        let py = y + p.sin(a) * r;
        p.vertex(px, py);
      }
      p.endShape();
    }
    p.pop();
  }

  function drawVerticalU(x, y, h, r, count, gap, col, weight = 2) {
    p.push();
    p.stroke(col);
    p.strokeWeight(weight);
    p.noFill();

    for (let i = 0; i < count; i++) {
      let offset = i * gap;
      p.beginShape();

      p.vertex(x - r - offset, 0);
      p.vertex(x - r - offset, y + h);

      for (let a = p.PI; a <= p.TWO_PI; a += 0.04) {
        let px = x + p.cos(-a) * (r + offset);
        let py = y + h + p.sin(-a) * (r + offset);
        p.vertex(px, py);
      }

      p.vertex(x + r + offset, y + h);
      p.vertex(x + r + offset, 0);

      p.endShape();
    }
    p.pop();
  }
};
