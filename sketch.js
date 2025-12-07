// Creature generator


console.log('sketch.js loaded');
window.onerror = function(message, source, lineno, colno, error) {
    try {
        const msg = document.createElement('div');
        msg.textContent = 'Error: ' + message + ' (line ' + lineno + ')';
        msg.style.position = 'fixed';
        msg.style.left = '12px';
        msg.style.bottom = '12px';
        msg.style.background = 'rgba(200,30,30,0.95)';
        msg.style.color = '#fff';
        msg.style.padding = '8px 10px';
        msg.style.borderRadius = '6px';
        msg.style.zIndex = 99999;
        document.body.appendChild(msg);
    } catch (e) {
    }
    console.error(message, error);
};

function setup() {
    createCanvas(windowWidth, windowHeight);
    noLoop();
}

function draw() {
    // generate creature first so background can subtly match its palette
    const creature = generateCreature();
    // minimalist background that complements the creature palette
    drawBackground(creature.palette);
    console.log('generated creature:', creature);
    push();
    translate(width / 2, height / 2 + creature.offsetY);
    // subtle shadow under the creature to ground it
    drawGroundShadow(creature);
    drawCreature(creature);
    pop();
}

function windowResized() {
    resizeCanvas(windowWidth, windowHeight);
    redraw();
}

// setup

// generator
function generateCreature() {
    const palettes = [
        ['#18222E', '#2F5AA0', '#FF6B50', '#FFE0A3'],
        ['#1B1F23', '#F06A85', '#F4D27A', '#F7F7F7'],
        ['#222428', '#D6A800', '#4EC79F', '#FFB8A3'],
        ['#2F3540', '#6FB3B8', '#F2F6FB', '#FF9AA2']
    ];

    const palette = random(palettes);
    const size = random(200, 360);
    const outline = floor(random(6, 14));
    const outlineOn = random() < 0.82;
    const eyeScale = random(0.9, 1.35);
    const headShapes = ['round', 'oval', 'square', 'chonk', 'pointy', 'diamond', 'horns'];
    const head = random(headShapes);
    const eyes = ['dots', 'hearts', 'x', 'shades', 'half-moon', 'mono', 'stars'];
    const eye = random(eyes);
    const mouths = ['smile', 'grin_sharp', 'open_tongue', 'teeth_block', 'stitched', 'teeth_row'];
    const mouth = random(mouths);
    const accs = ['cap', 'hood', 'bandana', 'none'];
    const accessory = random(accs);
    const ears = ['none', 'triangle', 'rounded'];
    const ear = random(ears);
    const offsetY = head === 'chonk' ? 10 : 0;
    const marks = ['star', 'scar', 'blush', 'flower', 'none'];
    const mark = random(marks);
    const markLocation = (mark === 'flower') ? random(['cheek', 'head', 'ear']) : null;
    const monoStyle = (eye === 'mono') ? random(['pupil', 'lit']) : null;
    const xScale = (eye === 'x') ? random(1, 1.6) : 1;
    const xBold = (eye === 'x') ? (random() < 0.45) : false;
    const hasHorns = random() < 0.22;

    return {
        palette,
        size,
        outline,
        outlineOn,
        eyeScale,
        head,
        eye,
        monoStyle,
        mouth,
        accessory,
        mark,
        markLocation,
        ear,
        offsetY,
        xScale,
        xBold,
        hasHorns
    };
}

// drawing
function drawCreature(c) {
    const s = c.size;
    const outline = c.outline;
    const base = c.palette[1];
    const accent = c.palette[2];
    const dark = c.palette[0];
    const light = c.palette[3] || '#fff';

    if (c.outlineOn) {
        stroke(dark);
        strokeWeight(outline);
    } else {
        noStroke();
    }
    fill(base);

    if (c.ear && c.ear !== 'none') {
        push();
        noStroke();
        fill(base);
        if (c.ear === 'triangle') {
            beginShape();
            vertex(-s * 0.42, -s * 0.18);
            vertex(-s * 0.62, -s * 0.58);
            vertex(-s * 0.22, -s * 0.3);
            endShape(CLOSE);
            beginShape();
            vertex(s * 0.42, -s * 0.18);
            vertex(s * 0.62, -s * 0.58);
            vertex(s * 0.22, -s * 0.3);
            endShape(CLOSE);
        } else if (c.ear === 'rounded') {
            ellipse(-s * 0.46, -s * 0.28, s * 0.18, s * 0.22);
            ellipse(s * 0.46, -s * 0.28, s * 0.18, s * 0.22);
        }
        pop();
    }

    if (c.head === 'round') {
        ellipse(0, 0, s, s * 1.05);
    } else if (c.head === 'oval') {
        ellipse(0, -10, s * 0.9, s * 1.2);
    } else if (c.head === 'square') {
        rectMode(CENTER);
        rect(0, 0, s * 0.95, s * 0.95, s * 0.12 * 1.5);
    } else if (c.head === 'chonk') {
        ellipse(0, 10, s * 1.2, s * 1.1);
    } else if (c.head === 'pointy') {
        beginShape();
        vertex(-s * 0.45, s * 0.25);
        vertex(0, -s * 0.68);
        vertex(s * 0.45, s * 0.25);
        endShape(CLOSE);
    } else if (c.head === 'diamond') {
        beginShape();
        vertex(0, -s * 0.7);
        vertex(-s * 0.5, 0);
        vertex(0, s * 0.45);
        vertex(s * 0.5, 0);
        endShape(CLOSE);
    } else if (c.head === 'horns') {
        ellipse(0, 0, s, s * 1.02);
        fill(dark);
        triangle(-s * 0.18, -s * 0.48, -s * 0.05, -s * 0.78, 0, -s * 0.42);
        triangle(s * 0.18, -s * 0.48, s * 0.05, -s * 0.78, 0, -s * 0.42);
        fill(base);
    }

    if (c.hasHorns && c.head !== 'horns') {
        fill(dark);
        triangle(-s * 0.18, -s * 0.48, -s * 0.05, -s * 0.78, 0, -s * 0.42);
        triangle(s * 0.18, -s * 0.48, s * 0.05, -s * 0.78, 0, -s * 0.42);
        fill(base);
    }

    noStroke();
    fill(light);
    ellipse(0, -s * 0.08, s * 0.6, s * 0.42);
    if (c.outlineOn) {
        stroke(dark);
        strokeWeight(outline / 3);
    } else {
        noStroke();
    }
    noFill();
    ellipse(0, -s * 0.08, s * 0.6, s * 0.42);

    drawEyes(c, s, dark, accent, light);
    drawMouth(c, s, dark, accent);
    drawMark(c, s, dark, accent);
    drawAccessory(c, s, dark, accent, base);
}

function drawEyes(c, s, dark, accent, light) {
    const eyeY = -s * 0.18;
    const eyeX = s * 0.16;
    const pupil = s * 0.08 * (c.eyeScale || 1);
    noStroke();

    if (c.eye === 'dots') {
        fill(dark);
        ellipse(-eyeX, eyeY, pupil, pupil);
        ellipse(eyeX, eyeY, pupil, pupil);
    } else if (c.eye === 'mono') {
        const centerX = 0;
        const centerY = eyeY - s * 0.02;
        const monoW = s * 0.28;
        const monoH = s * 0.14;
        if (c.monoStyle === 'lit') {
            fill(lerpColor(color(dark), color('#ffffff'), 0.6));
            ellipse(centerX, centerY, monoW, monoH);
            fill(accent);
            ellipse(centerX, centerY, monoW * 0.48, monoH * 0.6);
        } else {
            fill(light || '#fff');
            ellipse(centerX, centerY, monoW, monoH);
            fill(dark);
            ellipse(centerX, centerY, monoW * 0.34, monoH * 0.5);
            fill('#ffffff');
            ellipse(centerX + monoW * 0.12, centerY - monoH * 0.18, monoW * 0.08, monoH * 0.08);
        }
    } else if (c.eye === 'hearts') {
        fill(accent);
        drawHeart(-eyeX, eyeY, pupil);
        drawHeart(eyeX, eyeY, pupil);
        fill(dark);
        ellipse(-eyeX + 6, eyeY - 6, pupil * 0.35, pupil * 0.35);
        ellipse(eyeX + 6, eyeY - 6, pupil * 0.35, pupil * 0.35);
    } else if (c.eye === 'x') {
        const xScale = c.xScale || 1;
        const strokeW = (c.outlineOn ? c.outline / 2 : 2) * xScale * (c.xBold ? 1.5 : 1);
        if (c.outlineOn) {
            stroke(dark);
            strokeWeight(strokeW);
        } else {
            stroke(dark);
            strokeWeight(strokeW * 0.9);
        }
        line(-eyeX - pupil * 0.4 * xScale, eyeY - pupil * 0.4 * xScale, -eyeX + pupil * 0.4 * xScale, eyeY + pupil * 0.4 * xScale);
        line(-eyeX - pupil * 0.4 * xScale, eyeY + pupil * 0.4 * xScale, -eyeX + pupil * 0.4 * xScale, eyeY - pupil * 0.4 * xScale);
        line(eyeX - pupil * 0.4 * xScale, eyeY - pupil * 0.4 * xScale, eyeX + pupil * 0.4 * xScale, eyeY + pupil * 0.4 * xScale);
        line(eyeX - pupil * 0.4 * xScale, eyeY + pupil * 0.4 * xScale, eyeX + pupil * 0.4 * xScale, eyeY - pupil * 0.4 * xScale);
        noStroke();
    } else if (c.eye === 'shades') {
        fill(dark);
        rectMode(CENTER);
        rect(0, eyeY, s * 0.6 * (c.eyeScale || 1), s * 0.18 * (c.eyeScale || 1), s * 0.04);
    } else if (c.eye === 'half-moon') {
        fill(dark);
        arc(-eyeX, eyeY, pupil * 1.6, pupil * 1.6, PI * 0.1, TWO_PI - PI * 0.1, PIE);
        arc(eyeX, eyeY, pupil * 1.6, pupil * 1.6, PI * 0.1, TWO_PI - PI * 0.1, PIE);
    } else if (c.eye === 'stars') {
        push();
        translate(-eyeX, eyeY);
        fill(accent);
        star(0, 0, pupil * 0.25, pupil * 0.6, 5);
        pop();
        push();
        translate(eyeX, eyeY);
        fill(accent);
        star(0, 0, pupil * 0.25, pupil * 0.6, 5);
        pop();
    }
}

// mouth
function drawMouth(c, s, dark, accent) {
    const mouthY = s * 0.08;
    noStroke();

    if (c.mouth === 'smile') {
        if (c.outlineOn) {
            stroke(dark);
            strokeWeight(c.outline / 2);
        } else {
            noStroke();
        }
        noFill();
        arc(0, mouthY, s * 0.4, s * 0.2, 0, PI);
        noStroke();
    } else if (c.mouth === 'grin_sharp') {
        fill(dark);
        ellipse(0, mouthY + 6, s * 0.5, s * 0.28);
        fill(255);
        const teethW = s * 0.5;
        const teethH = s * 0.12;
        const left = -teethW / 2;
        for (let x = left; x < left + teethW + 1; x += teethW / 7) {
            beginShape();
            vertex(x, mouthY + 6);
            vertex(x + (teethW / 14), mouthY + 6 - teethH);
            vertex(x + (teethW / 7), mouthY + 6);
            endShape(CLOSE);
        }
    } else if (c.mouth === 'open_tongue') {
        fill(dark);
        ellipse(0, mouthY + 6, s * 0.46, s * 0.3);
        fill('#FF6B81');
        ellipse(0, mouthY + 10, s * 0.24, s * 0.14);
    } else if (c.mouth === 'teeth_block') {
        stroke(dark);
        strokeWeight(c.outline / 3);
        fill(255);
        rectMode(CENTER);
        rect(0, mouthY + 6, s * 0.38, s * 0.16, s * 0.03);
        noStroke();
    } else if (c.mouth === 'stitched') {
        if (c.outlineOn) {
            stroke(dark);
            strokeWeight(max(3, c.outline / 1.2));
        } else {
            stroke(dark);
            strokeWeight(3);
        }
        noFill();
        const left = -s * 0.18;
        const right = s * 0.18;
        line(left, mouthY + 6, right, mouthY + 6);
        const stitchCount = 6;
        for (let i = 0; i <= stitchCount; i++) {
            const t = i / stitchCount;
            const x = lerp(left, right, t);
            const tickH = s * 0.03;
            line(x, mouthY + 6 - tickH / 2, x, mouthY + 6 + tickH / 2);
        }
        noStroke();
    } else if (c.mouth === 'teeth_row') {
        fill(dark);
        ellipse(0, mouthY + 6, s * 0.44, s * 0.22);
        const totalW = s * 0.36;
        const count = floor(random(4, 9));
        const gap = totalW * 0.06;
        const toothW = (totalW - (gap * (count - 1))) / count;
        const startX = -totalW / 2 + toothW / 2;
        fill(255);
        for (let i = 0; i < count; i++) {
            rectMode(CENTER);
            rect(startX + i * (toothW + gap), mouthY + 6, toothW * 0.9, toothW * 0.9, toothW * 0.08);
        }
    }
}

function drawMark(c, s, dark, accent) {
    if (c.mark === 'star') {
        push();
        translate(s * 0.32, -s * 0.16);
        fill(accent);
        noStroke();
        star(0, 0, s * 0.03, s * 0.07, 5);
        pop();
    } else if (c.mark === 'flower') {
        if (c.markLocation === 'head') {
            push();
            translate(0, -s * 0.5);
            drawFlower(0, 0, s * 0.18, accent, dark);
            pop();
        } else if (c.markLocation === 'ear') {
            if (c.ear === 'triangle') {
                push();
                translate(-s * 0.62, -s * 0.58);
                drawFlower(0, 0, s * 0.08, accent, dark);
                pop();
                push();
                translate(s * 0.62, -s * 0.58);
                drawFlower(0, 0, s * 0.08, accent, dark);
                pop();
            } else {
                push();
                translate(s * 0.46, -s * 0.28);
                drawFlower(0, 0, s * 0.12, accent, dark);
                pop();
            }
        } else {
            push();
            translate(s * 0.32, -s * 0.16);
            drawFlower(0, 0, s * 0.12, accent, dark);
            pop();
        }
    } else if (c.mark === 'scar') {
        stroke('#000');
        strokeWeight(2);
        line(-s * 0.1, -s * 0.02, s * 0.12, s * 0.06);
        noStroke();
    } else if (c.mark === 'blush') {
        fill('#FFB6C1');
        noStroke();
        ellipse(-s * 0.22, s * 0.02, s * 0.08, s * 0.05);
        ellipse(s * 0.22, s * 0.02, s * 0.08, s * 0.05);
    }
}

function drawFlower(x, y, size, petalColor, centerColor) {
    push();
    translate(x, y);
    noStroke();
    fill(petalColor);
    for (let i = 0; i < 6; i++) {
        ellipse(0, -size * 0.5, size * 0.5, size * 0.9);
        rotate(TWO_PI / 6);
    }
    fill(centerColor);
    ellipse(0, 0, size * 0.5, size * 0.5);
    pop();
}

function drawAccessory(c, s, dark, accent, base) {
    noStroke();
    if (c.accessory === 'cap') {
        fill(dark);
        arc(0, -s * 0.36, s * 0.9, s * 0.5, PI, TWO_PI);
        fill(base);
        rectMode(CENTER);
        rect(0, -s * 0.36 + 6, s * 0.5, s * 0.14, s * 0.03);
    } else if (c.accessory === 'hood') {
        fill(dark);
        arc(0, -s * 0.12, s * 1.2, s * 1.0, PI, TWO_PI);
        fill(base);
        ellipse(0, s * 0.18, s * 0.9, s * 0.5);
    } else if (c.accessory === 'bandana') {
        fill(accent);
        triangle(-s * 0.48, s * 0.06, -s * 0.12, s * 0.1, -s * 0.36, s * 0.28);
        triangle(s * 0.48, s * 0.06, s * 0.12, s * 0.1, s * 0.36, s * 0.28);
    }
}

function drawHeart(x, y, size) {
    push();
    translate(x, y);
    scale(size / 40);
    beginShape();
    vertex(0, 10);
    bezierVertex(-12, -8, -25, 5, 0, -18);
    bezierVertex(25, 5, 12, -8, 0, 10);
    endShape(CLOSE);
    pop();
}

function star(x, y, radius1, radius2, npoints) {
    let angle = TWO_PI / npoints;
    let halfAngle = angle / 2.0;
    beginShape();
    for (let a = 0; a < TWO_PI; a += angle) {
        let sx = x + cos(a) * radius2;
        let sy = y + sin(a) * radius2;
        vertex(sx, sy);
        sx = x + cos(a + halfAngle) * radius1;
        sy = y + sin(a + halfAngle) * radius1;
        vertex(sx, sy);
    }
    endShape(CLOSE);
}


function drawBackground(palette) {
    push();
    
    noFill();
    const light = color(palette[3] || '#f7f7f7');
    const mid = color(palette[1] || '#eef4fb');
    for (let y = 0; y <= height; y += 2) {
        const t = y / height;
        const c = lerpColor(light, mid, constrain(t * 1.05, 0, 1));
        stroke(c);
        line(0, y, width, y);
    }

    noStroke();
    
    drawAbstractShapes(palette);

    
    drawVignette();
    pop();
}

function drawAbstractShapes(palette) {
    push();
    noStroke();
    const accent = color(palette[2] || '#d6a800');
    
    fill(red(accent), green(accent), blue(accent), 28);
    const blobs = 5;
    for (let i = 0; i < blobs; i++) {
        const x = random(width * 0.12, width * 0.88);
        const y = random(height * 0.12, height * 0.6);
        const w = random(80, 260);
        const h = w * random(0.18, 0.7);
        ellipse(x, y, w, h);
    }
    
    fill(255, 22);
    ellipse(width * 0.12, height * 0.18, 120, 120);
    ellipse(width * 0.88, height * 0.14, 90, 90);
    pop();
}

function drawVignette() {
    push();
    noStroke();
    
    for (let i = 0; i < 5; i++) {
        const alpha = map(i, 0, 4, 18, 110);
        fill(0, alpha);
        ellipse(width / 2, height / 2, width - i * 90, height - i * 60);
    }
    pop();
}

function drawGroundShadow(c) {
    push();
    noStroke();
    
    const baseAlpha = 60;
    for (let i = 0; i < 6; i++) {
        const a = baseAlpha * (1 - i / 7);
        fill(0, a);
        const w = c.size * 1.05 + i * 18;
        const h = c.size * 0.32 + i * 6;
        const yOff = c.size * 0.58 + i * 2;
        ellipse(0, yOff, w, h);
    }
    pop();
}