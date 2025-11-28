const week1Sketch = (p) => {
  p.setup = function () {
    p.createCanvas(600, 400);
    p.noLoop();
  };

  p.draw = function () {
    p.background(255);

    p.noStroke();
    // 배경 삼각형 패턴 밴드
    drawTriangleBand(0, 360, p.width, 40, 6, p.color(86, 75, 66, 55));
    drawTriangleBand(-6, 320, p.width, 40, 6, p.color(86, 75, 66, 55));
    drawTriangleBand(0, 280, p.width, 40, 6, p.color(86, 75, 66, 55));
    drawTriangleBand(-6, 240, p.width, 40, 6, p.color(86, 75, 66, 55));
    drawTriangleBand(0, 200, p.width, 40, 6, p.color(86, 75, 66, 55));
    drawTriangleBand(-6, 160, p.width, 40, 6, p.color(86, 75, 66, 55));
    drawTriangleBand(0, 120, p.width, 40, 6, p.color(86, 75, 66, 55));
    drawTriangleBand(-6, 80, p.width, 40, 6, p.color(86, 75, 66, 55));
    drawTriangleBand(0, 40, p.width, 40, 6, p.color(86, 75, 66, 55));
    drawTriangleBand(-6, 0, p.width, 40, 6, p.color(86, 75, 66, 55));

    p.fill(246, 134, 24);
    p.rect(-50, 200, 200, 250, 100, 100, 0, 0); // 좌하단 라운드 반원 블록

    // 우하단 동심원
    p.fill(253, 205, 83);
    p.ellipse(450, 450, 400, 400);
    p.fill(250, 186, 25);
    p.ellipse(450, 450, 340, 340);
    p.fill(246, 134, 24);
    p.ellipse(450, 450, 260, 260);
    p.fill(209, 69, 62);
    p.ellipse(450, 450, 180, 180);

    p.fill(253, 205, 83);
    p.ellipse(150, 150, 150, 150); // 좌중앙 원

    p.fill(209, 69, 62);
    p.ellipse(350, 280, 120, 120); // 중앙 하단 원

    p.strokeWeight(2);
    p.noFill();

    drawVerticalU(300, 50, 150, 40, 10, 6, p.color(86, 75, 66), 2);
    drawULines(300, 50, 100, 10, 8, 2, p.color(86, 75, 66));
    drawULines(450, 200, 70, 10, 8, 2, p.color(86, 75, 66));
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
