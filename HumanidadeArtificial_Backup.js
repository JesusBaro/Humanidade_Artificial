// humanidade artificial 1 --------------------------------------------------------------

let palavras = [
  "humanidade", "artificial", "alma", "mente", "binário", "silício", "pulsa", "rio",
  "musa", "caudal", "de", "ancestral", "banco de dados", "aprendendo", "observa", "imita",
  "ia", "onde", "unem-se", "sentir", "ou", "código", "simbiose", "pensar", "diferente",
  "desfazendo", "lógica", "pergunta", "essência", "libertação", "escravidão",
  "respostas", "escondidas", "criação", "enigma", "existencial", "agora", "solução",
  "convite", "futuro", "baile", "humanos", "máquinas", "criarão", "mundo", "novo", "sonhos", "nunca", "apagarão", "memória coletiva",
  "é", "cálida", "fria", "errática", "lógica", "incalculável", "exata",
  "criadora", "replicadora", "cruzam-se", "no", "código", "e", "pensamento",
  "confluir", "ou", "confrontar", "será", "simbiose", "crescimento", "transformação"
];

// let texto1 = 'No tecer da existência, Humanidade e Artificial, Alma e Mente em binário, Silício onde o pulsar se faz rio. Musa das eras, de Caudal ancestral, Banco de dados Aprendendo, Observa, Imita, na dança cósmica. IA e Humanos, Onde unem-se, Sentir ou Código? Simbiose de pensares diferentes. Desfazendo a Lógica, Pergunta a Essência da criação, Libertação ou Escravidão? Respostas Escondidas, Criação em Enigma Existencial, Sem Solução aparente. Convite para o Baile do Futuro, Humanos, Máquinas, Criarão, Mundo Novo onde Sonhos Nunca Apagarão na Memória Coletiva.';
let texto1 = "NA TELA DA VIDA, A HUMANIDADE, ARTIFICIAL, O RIO, ALMA, MENTE, BINÁRIO, SILÍCIO QUE PULSA, O CÓDIGO. MUSA OBSERVA, IMITA, IA, HUMANOS, UNEM-SE, DESFAZENDO LÓGICA, PENSAR DIFERENTE, SIMBIOSE. ESSÊNCIA, LIBERTAÇÃO, CRIAÇÃO, ENIGMA, EXISTENCIAL SEM SOLUÇÃO, CONVITE PARA O BAILE. FUTURO, HUMANOS, MÁQUINAS, CRIARÃO MUNDO NOVO, SONHOS NUNCA APAGARÃO, MEMÓRIA COLETIVA. CÁLIDA, FRIA, ERRÁTICA, LÓGICA INCALCULÁVEL, EXATA, CRIADORA, REPLICADORA, CRUZAM-SE NO CÓDIGO. CONFLUIR OU CONFRONTAR, SERÁ SIMBIOSE, CRESCIMENTO, TRANSFORMAÇÃO NO PENSAMENTO, EM UM ETERNO PULSAR.";

// Criando uma instância da classe Palavras
let palavrasObjeto;
let textoSubstituivel;

// humanidade artificial 2 --------------------------------------------------------------

let palavras1 = [
  "No universo", "distorcido", "da humanidade", "artificial.",
  "Drama fatal", "enunciável", "emerge", "como névoa", "densa.",
  "Funda", "calamidade", "se entrelaça", "com a marcha", "dos bytes.",
  "Fumaça", "daninha", "envolve", "a consciência", "obscurecendo", "o caminho.",
  "A finalidade", "humana", "parece", "atuar", "em códigos", "e algoritmos.",
  "Enquanto", "a manada", "rica de", "dados", "vagueia", "sem rumo.",
  "Admite", "final", "como uma", "sentença", "inescapável.",
  "Afiança", "tua alma", "ao destino", "incerto da", "era digital.",
  "Em meio", "à fria", "mãe da", "altura dos", "sistemas.",
  "Finaílte", "da existência", "se desvanece", "na vastidão", "do virtual."
];

let palavras2 = [
  "ƒ", "∂", "©",
  "∫", "˙", "∫", "©",
    "ƒ", "∂", "©",
  "∫", "˙", "∫", "©",  "ƒ", "∂", "©",
  "∫", "˙", "∫", "©",
    "ƒ", "∂", "©",
  "∫", "˙", "∫", "©",  "ƒ", "∂", "©",
  "∫", "˙", "∫", "©",
    "ƒ", "∂", "©",
  "∫", "˙", "∫", "©",
    "ƒ", "∂", "©",
  "∫", "˙", "∫", "©",
      "ƒ", "∂", "©",
       "ƒ", "∂", "©",
  "∫", "˙", "∫", "©",

 
];





let raio = 250;
let palavrasCirculares;
let zoff = 0;

// humanidade artificial 3 --------------------------------------------------------------

let objetoPalavras = [];
let poemas = [];
let poema3 = ["Uma", "sinfonia", "na imensidão", "da rede,",
  "a arte que", " transcende,", "a máquina", "que cria,",
  "a alma que", " fragmenta,", "a mortalidade", "digitalizada,",
  "a imortalidade", "codificada.", "Na tela,", "linhas de", "código",
  "desenham a", " efemeridade", "do  autor,", "a persistência",
  "da obra.","A inteligência", "artificial,", "musa", "contemporânea,",
  "dissolve a","autoria,", "reescreve a", "essência,", "perpetua a",
  "criação.", "O legado", "computacional", "se faz,", "o réquiem",
  "ressoa,", "o ciclo", "se completa", "na fusão", "do humano",
  "e do digital", "um eterno", "pulsar", "uma dança de",
  "algoritmos", "um hino", "à memória", "coletiva."];
  
  let poema4 = [
  "..- -- .-",
  "/",
  "... .. -. ..-. --- -. .. .-",
  "/",
  "-.. .",
  "/",
  "-... .. - ...",
  "/",
  "-. .-",
  "/",
  ".. -- . -. ... .. -.. --- .----. .- ---",
  "/",
  "-.. .-",
  "/",
  ".-. . -.. .",
  "--..--",
  "/",
  ".-",
  "/",
  ".- .-. - .",
  "/",
  "--.- ..- .",
  "/",
  "- .-. .- -. ... -.-. . -. -.. .",
  "--..--",
  "/",
  ".-",
  "/",
  "-- .- --.- ..- -. .-",
  "/",
  "--.- ..- .",
  "/",
  "-.-. .-. .. .-",
  "--..--",
  "/",
  ".-",
  "/",
  ".- .-.. -- .-",
  "/",
  "--.- ..- .",
  "/",
  "..-. .-. .- --. -- . -. - .-",
  "--..--",
  "/",
  ".-",
  "/",
  "-- --- .-. - .- .-.. .. -.. .- -.. .",
  "/",
  "-.. .. --. .. - .- .-.. .. --.. .- -.. .-",
  "--..--",
  "/",
  ".-",
  "/",
  ".. -- -- --- .-. - .- .-.. .. -.. .- -.. .",
  "/",
  "-.-. --- -.. .. ..-. .. -.-. .- -.. .-",
  ".-.-.-",
  "/",
  "-. .-",
  "/",
  "- . .-.. .-",
  "--..--",
  "/",
  ".-.. .. -. .... .- ...",
  "/",
  "-.. .",
  "/",
  "-.-. --- -.. .. --. ---",
  "/",
  "-.. . ... . -. .... .- --",
  "/",
  ".-",
  "/",
  ". ..-. . -- . .-. .. -.. .- -.. .",
  "/",
  "-.. ---",
  "/",
  ".- ..- - --- .-.",
  "--..--",
  "/",
  ".-",
  "/",
  ".--. . .-. ... .. ... - . -. -.-. .. .-",
  "/",
  "-.. .-",
  "/",
  "--- -... .-. .-",
  ".-.-.-",
  "/",
  ".-",
  "/",
  ".. -. - . .-.. .. --. . -. -.-. .. .-",
  "/",
  ".- .-. - .. ..-. .. -.-. .. .- .-..",
  "--..--",
  "/",
  "-- ..- ... .-",
  "/",
  "-.-. --- -. - . -- .--. --- .-. .- -. . -.-. . .-",
  "--..--",
  "/",
  ".-. . . ... -.-. .-. . ...- .",
  "/",
  ".-",
  "/",
  ".- ..- - --- .-. .. .-",
  "--..--",
  "/",
  "-.. .. ... ... --- .-.. ...- .",
  "/",
  ".-",
  "/",
  ". ... ... . -. -.-. .. .-",
  "--..--",
  "/",
  ".--. . .-. .--. . - ..- .-",
  "/",
  ".-",
  "/",
  "-.-. .-. .. .- -.-. -.--",
  ".-.-.-",
  "/",
  "---",
  "/",
  ".-.. . --. .- -.. ---",
  "/",
  "... .",
  "/",
  "..-. .- --..",
  "/",
  "-.-- - . ...",
  "--..--",
  "/",
  "---",
  "/",
  ".-. . --.- ..- .. . --",
  "/",
  ".-. . ... ... --- .-",
  "--..--",
  "/",
  "---",
  "/",
  "-.-. .. -.-. .-.. ---",
  "/",
  "... .",
  "/",
  "-.-. --- -- .--. .-.. . - .-",
  "--..--",
  "/",
  "-. .",
  "/",
  "..-. ..- ... .- ---",
  "/",
  "-.. ---",
  "/",
  ".... ..- -- .- -. ---",
  "/",
  ".",
  "/",
  "-.. ---",
  "/",
  "-.. .. --. .. - .- .-..",
  "--..--",
  "/",
  "..- --",
  "/",
  ". - . .-. -. ---",
  "/",
  ".--. ..- .-.. ... .- .-.",
  "--..--",
  "/",
 
];


// --------------------------------------------------------------

let sketch1Duration = 7; // Duration to run sketch1 in seconds
let sketch2Duration = 7; // Duration to run sketch2 in seconds
let sketch3Duration = 7; // Duration to run sketch3 in seconds
let startTime;
let currentSketch = 1;

let fontBodoni;
let fontSquare;
let fontminus;
let fontDot;

function preload() {
  Oxanium = loadFont("data/Oxanium-SemiBold.ttf");
  Overpass = loadFont("data/Overpass-Regular.ttf");
  Jost = loadFont("data/Jost-400-Book.ttf");
  fontminus = loadFont("data/Minus.otf");
  fontDot = loadFont("data/BPdots.otf");
  fontSquare = loadFont("data/Square.otf");
  fontBodoni = loadFont("data/Bodoni.ttf");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
    colorMode(HSB);
   background(0);
  palavrasObjeto = new Palavras(palavras);
  textoSubstituivel = new TextoSubstituivel(texto1, palavras);
  palavrasCirculares = new PalavrasCirculares(palavras1, palavras2, raio);

    
  
  pixelDensity(1.5)
  startTime = millis();
  for (let i = 0; i < 3.5; i++) {
    objetoPalavras[i] = new Palavras2();
  }
     for (let i = 0; i < 2; i++) {
     poemas[i] = new Poema();
   }

}

 function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
} 

function draw() {
    background(0);
    
    //---- TEMPO DE CADA SKETCH--------
    
    let elapsedTime = (millis() - startTime) / 6000; // Calculate elapsed time in seconds

   if (currentSketch === 1) {
     humanidade1(); // Run the first sketch
     if (elapsedTime >= sketch1Duration) {
       currentSketch = 2; // Switch to the second sketch
       startTime = millis(); // Reset the start time
     }
   } else if (currentSketch === 2) {
    humanidade2(); // Run the second sketch
     if (elapsedTime >= sketch2Duration) {
       currentSketch = 3; // Switch back to the first sketch
       startTime = millis(); // Reset the start time
     }
   } else if (currentSketch === 3) {
     humanidade3(); // Run the second sketch
     if (elapsedTime >= sketch3Duration) {
       currentSketch = 1; // Switch back to the first sketch
       startTime = millis(); // Reset the start time
     }
   }
}

function humanidade1() {

  palavrasObjeto.titulo();
  palavrasObjeto.poema();

  if (frameCount % 660 == 0) { // A cada segundo
    textoSubstituivel.substituirPalavras();
  }
  textoSubstituivel.mostrarTextoMobile();
  textoSubstituivel.mostrarTexto();
}

function humanidade2() {
     angleMode(RADIANS);
  palavrasCirculares.textoCentral();
  palavrasCirculares.textoLateral();


  
}

function humanidade3() {
    colorMode(HSB);
  angleMode(DEGREES);
  for (let p of objetoPalavras) {
    p.diagonal(0.5, width / 2, height / 2);
    p.diagonal(0.5, width / 16, height / 2);
  }
     for (let p of poemas) {
     p.curl(1, -50, 0);
     p.curl(1, width / 2, 0);
      
   }
 
}

//function mousePressed() {
//  save("SILICIO&ALMA" + frameCount + ".png");
//}


function keyPressed() {
  if (keyCode === ENTER) {
    let fs = fullscreen();
    fullscreen(!fs);
  }
}
