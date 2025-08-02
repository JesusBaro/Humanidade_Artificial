class Palavras2 {
  constructor() {

    this.noiseStart1 = random(1000000);
    this.a = 0;
    this.noiseLoop1 = new NoiseLoop(10, 0, width * 3);
    this.tamfont = 5;
  }
  diagonal(scl, x, y) {
    push();
    translate(width/-3+ x, y);

    scale(scl);
    for (let y = -1000; y < height+50; y += 50) {
      // Use noiseLoopX to get X position within diagonal
      this.x = this.noiseLoop1.value(this.noiseStart1 + y * 0.01);
      blendMode(DIFFERENCE);
      push()

        textFont(Jost);
      //rotate(map(tan(frameCount * -0.0001), -1, 1, 0, 90));
      fill(map(noise(this.tamfont*6), 0, 1, 0, 30));
      textSize(map(noise(this.tamfont), 0, 1, 10, 60));
      text('Erro', width/-3+ this.x, y*1.5 );
      pop()
        push()
        textFont(Jost);
      fill(map(noise(this.tamfont*5), 0, 1, 0, 30));
      textSize(map(noise(this.tamfont/4), 0, 1, 10, 60));
      text('404', width/10-500+ this.x, y*1.5);

      pop();
    }
    this.noiseStart1 += 0.009;
    this.tamfont += 0.005;
    pop();
  }
}

class Poema {
  constructor() {
    this.noiseStart = random(1000000);
    this.a = 0;
    this.noiseLoop = new NoiseLoop(10, 0, width / 2);
    this.x = 0;
  }

  curl(scl, x, y) {
    push();
    blendMode(DIFFERENCE);
    translate(x, y);
    textFont(Overpass);
    //scale(scl);
    // Calculate the available space for text elements
    let availableHeight = height ; // Subtract spacing for the first element

    // Calculate the required font size to fit all elements
    let fontSize1 = Math.min(100, availableHeight / (palavras1.length )); // Adjust spacing if needed
    // Calculate the dynamic loop count based on available height and font size
    let loopCount = Math.floor(availableHeight / fontSize1);


    blendMode(DIFFERENCE);



    for (let i = -10; i < loopCount; i++) {
      let ypos = i * fontSize1 + 100; // Adjust spacing as needed
      this.x = this.noiseLoop.value(-this.noiseStart + ypos * 0.0150);
      this.x2 = this.noiseLoop.value(-this.noiseStart + ypos * 0.02);

      push()
        fill(map(noise(this.noiseStart*20), 0, 1, 40, 90));
      textSize(fontSize1-1);
      text(poema3[i], width/-2.5+ this.x, (ypos/1.2) + 20); // Start from index 1 (skip the number)
      pop()


        push()
        stroke(map(noise(this.noiseStart*20), 0, 1, 0, 50));
      strokeWeight(2.5)
        //rotate(map(sin(frameCount * -0.1), -1, 1, 0,20));
        fill(map(noise(this.noiseStart*20), 0, 1, 40, 100));
      textSize(fontSize1-1);
      text(poema4[i], width/2.25 + (this.x2), (ypos/1.3) + 20); // // Start from index 1 (skip the number)
      pop()
    }
    this.noiseStart += 0.007;
    pop();
  }
}
