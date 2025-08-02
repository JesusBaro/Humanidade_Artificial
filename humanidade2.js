class PalavrasCirculares {
  constructor(palavras1, palavras2, palavras3, raio, vibrar) {
    this.palavras1 = palavras1;
    this.palavras2 = palavras2;
    this.palavras3 = palavras3;
    this.raio1 = width/5;
    this.raio2 = width/8;
    this.raio3 = width/8;
    this.angulo0 = 0;
    this.angulo1 = 0;
    this.angulo2 = 0;
    this.angulo3 = 0;
    this.angulo4 = 0;
    this.angulo5 = 0;
    this.brilho = 0;
    this.brilho3 = 0;
  }


  textoCentral() {
    this.brilho += 0.1; // vibracao
    translate(width / 2, height / 2); // Movendo a origem para o centro da tela
    this.angulo0 -= 0.004;
    this.angulo1 += 0.007;// Incrementando o ângulo para a animação
    this.angulo4 += 0.008;
    this.angulo5 += 0.009;
     textAlign(CENTER);
     
    push() //0
  
    for (let i = 0; i < this.palavras1.length; i++) {
      // Calculando a posição da palavra ao redor do círculo para palavras1
      


// círculo externo | poema principal
      push()//1
      
       blendMode(ADD);
        let x1 = this.raio1 * cos(this.angulo0 + TWO_PI / this.palavras1.length * i);
      let y1 = this.raio1 * -sin(this.angulo0  + TWO_PI / this.palavras1.length * i);
       
        push()//1
      textSize(width/80);
      fill(100, 0, map(noise(this.brilho), 0, 1, 40, 90));
      textFont(Jost);
      text(this.palavras1[i], x1, y1);
      pop()//1


        push()//2
       blendMode(DIFFERENCE);
        textFont(Overpass);
      textSize(width/100);
    fill(0, 0, map(noise(this.brilho/5), 0, 1, 30, 90));
      let x1A = this.raio1 * cos(this.angulo1  - TWO_PI / this.palavras1.length * i);
      let y1A = this.raio1 * sin(this.angulo1 - TWO_PI / this.palavras1.length * i);
      text(this.palavras1[i], x1A / 1.8, y1A / 1.8)
        pop()//2

        fill(0, 0, map(noise(this.brilho), 0, 1, 0, 70));
      push()//3
   
        let x1B = this.raio1 * cos(this.angulo5  - TWO_PI*4 / this.palavras1.length * i);
      let y1B = this.raio1 * sin(this.angulo5 - TWO_PI / this.palavras1.length * i);
       
       push()
         blendMode(DIFFERENCE);
      textFont(Jost);
      textSize(20);
      fill(0, 0, map(noise(this.brilho2), 0, 1, 0, 90));
      text(this.palavras2[i], (x1B) / 9, y1B/12);// infinito CENTRO
      pop()
      
      push()
        blendMode(DIFFERENCE);

      text(this.palavras2[i], width/3.2 - (x1B) / 9, y1B/16);//infinito DIRETIA
      text(this.palavras2[i], width/-3.2 +(x1B)/ 9, y1B/12);//infinito ESQUERDA
      pop()
      
      push()//4
        rotate(-PI/2);
         //blendMode(REPLACE);
      fill(0, 0, map(noise(this.brilho), 0, 1, 0, 90));
      text(this.palavras2[i], 0 -(x1B) / 9, y1B/12);//infinito MEIO VIRADO
      pop()
        pop()

        push()
       //fill(0, 0, map(noise(this.brilho*7), 0, 1, 0, 70));
        let x1C = this.raio1 * cos(this.angulo4  + PI*4 / this.palavras1.length * i);
      let y1C = this.raio1 * -sin(this.angulo5 - TWO_PI / this.palavras1.length * i);
      textFont(Jost);
      textSize(29);

         push()
       //fill(0, 0, map(noise(this.brilho*PI), 0, 1, 0, 90));
      text(this.palavras2[i], width/-3.2 + x1C / 6, y1C/12); // coroa ESQUERDA
           pop()

      push()
       fill(0, 0, map(noise(this.brilho3), 0, 1, 0, 90));
      text(this.palavras2[i], width/3.2 + x1C / 6, y1C/12);//coroa DIREIRO
   pop()
      
      pop()
        pop() 
    }
  }

  textoLateral() {//fundo
    push();
    this.angulo2 += 0.003; // Incrementando o ângulo para a animação
    this.brilho3 += 0.01;

    textSize(10);
    for (let i = 0; i < this.palavras2.length; i+=0.7) {
      let x2 = this.raio2 / sin(this.angulo2 + TWO_PI / this.palavras2.length * i);
      let y2 = this.raio2 / cos(this.angulo2 + TWO_PI / this.palavras2.length * i);

      // Desenhando a palavra de palavras2
      for (let j = 0; j < 15; j+=0.5) {
        fill(0, 0, map(noise(this.brilho3), 0, 1, 10, 30));
        text(this.palavras2[j], width/3.2 +(x2 / 3 * j ), (y2 / 5 )); //fundo direito
        text(this.palavras2[j], -width/3.2 + (x2 / 3 * j), y2 / 5); //fundo esquerdo
        text(this.palavras2[j], (x2 / 3 * j), y2 / 5); //fundo centro
      }
    }
    pop();
  }

 
}
