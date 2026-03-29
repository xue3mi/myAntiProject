let ripples = []; // 用一个数组来同时管理多个波纹
// 精心挑选的霓虹配色方案
let colors = ['#f72585', '#7209b7', '#3a0ca3', '#4361ee', '#4cc9f0', '#00f5d4'];

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(10); // 深色背景让发光效果更明显
  noFill();
}

function draw() {
  // 1. 拖尾效果：用带透明度的深色覆盖上一帧内容，而不是完全清除
  // 这会留下非常好看的光晕轨迹
  background(10, 10, 10, 25);

  // 2. 混合模式：开启叠加发光模式 (Additive Blending)
  blendMode(ADD);

  // 倒序遍历数组，方便在波纹消失时将其移除
  for (let i = ripples.length - 1; i >= 0; i--) {
    let rp = ripples[i];

    // Canvas 原生 API：添加发光阴影效果
    drawingContext.shadowBlur = rp.size / 4;
    drawingContext.shadowColor = rp.col;

    strokeWeight(rp.weight);
    // 使用 rgba 控制颜色和透明度
    stroke(red(rp.col), green(rp.col), blue(rp.col), rp.alpha);
    circle(rp.x, rp.y, rp.size);

    // 更新状态：逐渐变大并且变得透明
    rp.size += rp.speed;
    rp.alpha -= rp.fadeSpeed;

    // 如果完全透明或者太大了，就从画面中移除这个波纹
    if (rp.alpha <= 0 || rp.size > rp.maxSize) {
      ripples.splice(i, 1);
    }
  }

  // 恢复默认混合模式，否则拖尾背景也会跟着叠加变白
  blendMode(BLEND);
  drawingContext.shadowBlur = 0; // 重置阴影

  // 3. 自动生成：即使你不动鼠标，画面也会随机产生波纹（像水面落雨）
  if (frameCount % 30 === 0) {
    spawnRipple(random(width), random(height), false);
  }
}

// 核心函数：在指定位置生成一个新的波纹
function spawnRipple(x, y, isBurst) {
  let c = color(random(colors));

  // 主波纹
  ripples.push({
    x: x,
    y: y,
    size: random(5, 20),
    maxSize: random(150, 600),
    speed: random(2, 6),
    alpha: 255,
    fadeSpeed: random(1.5, 4),
    col: c,
    weight: random(1, 4)
  });

  // 4. 多重爆发效果：如果是鼠标点击，则在同一点额外生成多个速度、颜色不同的副波纹
  if (isBurst) {
    let numRings = Math.floor(random(2, 6)); // 额外生成 2 到 5 个圈
    for (let i = 1; i <= numRings; i++) {
      ripples.push({
        x: x,
        y: y,
        size: random(5, 20),
        maxSize: random(100, 400),
        speed: random(3, 8) + i * 0.5,
        alpha: 200,
        fadeSpeed: random(3, 8),
        col: color(random(colors)),
        weight: random(0.5, 2)
      });
    }
  }
}

// 交互 1：鼠标点击时，产生一次强烈的多重圈大爆发
function mousePressed() {
  spawnRipple(mouseX, mouseY, true);
}

// 交互 2：鼠标拖拽滑动时，沿途留下一串轻盈的波纹
function mouseDragged() {
  if (frameCount % 4 === 0) { // 控制生成的密度
    spawnRipple(mouseX, mouseY, false);
  }
}

// 随窗口自适应大小
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(10);
}
