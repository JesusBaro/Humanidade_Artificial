// Definição da classe Palavras
class Palavras {
  constructor(lista) {
    this.lista = lista;
    // Velocidade do movimento controlada por esta variável
    this.velocidadeMovimento1 = 0;
    this.velocidadeMovimento2 = 0;
    this.velocidadeMovimento3 = 0;
    this.velocidadeMovimento4 = 0;
    this.b1 = 0;

    this.b2 = 0;

    this.b3 = 0;

    this.b4 = 0;
        this.b5 = 0;
  }
  titulo() {
    noFill();
    textAlign(CENTER, BASELINE);

    for (let i = 0; i < this.lista.length; i += 3) {
      let x2 = noise(i);
      let y2 = noise(i);

      x2 += map(noise(i, this.velocidadeMovimento3), 0, 1, 0, width);
      y2 += map(noise(i, this.velocidadeMovimento3 + 10), 0, 1, 0, height/1.5);

      push();

      textSize(width/60);
      strokeWeight(1);
      stroke(0, 0, map(noise(this.b3), 0, 1, i, 50));
      textFont(Oxanium);
      text("Humanidade", width/-8 +(x2), height/20-100+ (y2/2));

      push();
      stroke(0, 0, map(noise(this.b3), 0, 1, i, 60));
      text("Artificial", width/25 +x2 + 150, height/1.4+ (y2/2)); // Corrigido aqui
      pop();
      pop();
    }
    this.b3 += 0.001;
    this.velocidadeMovimento3 += 0.001;
  }

  //poema central
  poema() {
    for (let i = 0; i < this.lista.length; i++) {
      let x = noise(i);
      let y = noise(i);


      // Adiciona o efeito de movimento usando Perlin noise
      x += map(noise(i, this.velocidadeMovimento1), 0, 1, 500, width/1.2);
      y += map(noise(i, this.velocidadeMovimento1 *1.5 + 8000), 0, 1, 120, height/1.2);

      push();
      textSize(width/80);
      fill(0, 0, map(noise(this.b1), 0, 1, i, 70));
      textStyle(ITALIC);
      textFont(Jost);
      text(this.lista[i], x, y);

strokeWeight(i/50);
      stroke(0, 0, map(noise(this.b1), 0, 1, i + 30, 10));
      line(x, y, width / 2, height / 2);
      pop();
    }
    this.h1 += 0.007;
    this.s1 += 0.04;
    this.b1 += 0.03;
    this.velocidadeMovimento1 -= 0.001;
  }

  assinatura() {
    //noFill()
    for (let i = 0; i < 5; i +=1) {
      let x4 = noise(i);
      let y4 = noise(i);

      // Adiciona o efeito de movimento usando Perlin noise
      x4 += map(noise(i, this.velocidadeMovimento2), 0, 1, 0, width/3)+150;
      y4 += map(noise(i, this.velocidadeMovimento2 + 100), 0, 1, 0, 0);
      textAlign(CENTER, BASELINE);

      push();
      textSize(20);
      strokeWeight(0.7);
      noFill();
      //fill(0)
      fill(0, 0, map(noise(this.b2), 0, 1, 50, 70));
      textFont(Jost);
      text("Baro", x4, height);
      pop();
    }
    this.h2 += 0.001;
    this.s2 += 0.01;
    this.b2 += 0.0001;
    this.velocidadeMovimento2 += 0.005;
  }
}


class TextoSubstituivel {

  constructor(texto, palavras, b5) {
    this.textoOriginal = texto;
    this.textoModificado = texto;
    this.palavras = palavras;
    this.b5 = 0;
  }

  substituirPalavras() {

    let palavrasTexto = this.textoOriginal.split(" ");
    for (let i = 0; i < palavrasTexto.length; i++) {
      if (random() < 0.01) { // Probabilidade de substituir uma palavra
        let indexPalavra = int(random(this.palavras.length));
        palavrasTexto[i] = this.palavras[indexPalavra];
      }
    }
    this.textoModificado = palavrasTexto.join(" ");
  }

  //poema lateral direita texto corrido
  mostrarTexto() {
    push()
      // noFill()
      textAlign(RIGHT, TOP);
    textSize(15);
    textFont(Overpass);
    textStyle(ITALIC)
      fill(0, 0, map(noise(this.b5), 0, 1, 60, 90));
    stroke(0, 0, map(noise(this.b5), 0, 1, 20, 90));
    text(this.textoModificado, width /1.3, height / 8, width/6, height);
    pop()

      this.b5 += 0.1;
  }

  //poema pequeno esquerdo
  mostrarTextoMobile() {
    push()
      textAlign(LEFT, TOP);
    textSize(width/140);
    textStyle(BOLD)
      textFont(Overpass);
    fill(0, 0, map(noise(this.b5), 0, 1, 190, 400));
    text(this.textoModificado, width /8-100, height / 1.55, width/5, height);
    pop()
      this.b5 += 0.01;
  }
}
