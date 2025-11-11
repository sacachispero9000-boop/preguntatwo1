const categories = ['Geografia', 'Historia', 'Matematicas', 'Ciencias', 'Cine', 'Futbol', 'Arte', 'Literatura', 'Cultura General'];
const colors = ['#4CAF50','#F44336','#2196F3','#FFC107','#9C27B0','#FF9800','#00BCD4','#E91E63','#607D8B'];

const allTriviaQuestions = {
  "Geografia": [
    {question: "¿Cuál es la capital de Francia?", options: ["París","Lyon","Marsella","Niza"], answer: "París"},
    {question: "¿En qué continente está Brasil?", options: ["América del Sur","Asia","África","Europa"], answer: "América del Sur"},
    {question: "¿Cuál es el río más largo del mundo?", options: ["Nilo","Amazonas","Yangtsé","Misisipi"], answer: "Amazonas"},
    {question: "¿Cuál es la capital de Canadá?", options: ["Toronto","Ottawa","Vancouver","Montreal"], answer: "Ottawa"},
    {question: "¿En qué país se encuentra la cordillera de los Andes?", options: ["Chile","Italia","Japón","Sudáfrica"], answer: "Chile"},
    {question: "¿Cuál es el desierto más grande del mundo?", options: ["Sahara","Gobi","Kalahari","Mojave"], answer: "Sahara"},
    {question: "¿Qué mar baña las costas de España al este?", options: ["Mar Mediterráneo","Océano Atlántico","Mar Negro","Mar Báltico"], answer: "Mar Mediterráneo"},
    {question: "¿Cuál es la capital de Japón?", options: ["Tokio","Osaka","Kioto","Yokohama"], answer: "Tokio"},
    {question: "¿En qué país está la ciudad de El Cairo?", options: ["Egipto","Turquía","Marruecos","Líbano"], answer: "Egipto"},
    {question: "¿Cuál es la isla más grande del mundo?", options: ["Groenlandia","Madagascar","Borneo","Nueva Guinea"], answer: "Groenlandia"},
    {question: "¿Qué línea divide la Tierra en hemisferio norte y sur?", options: ["Ecuador","Trópico de Cáncer","Meridiano de Greenwich","Trópico de Capricornio"], answer: "Ecuador"},
    {question: "¿Cuál es la capital de Australia?", options: ["Sidney","Melbourne","Canberra","Perth"], answer: "Canberra"},
    {question: "¿Qué oceáno está al oeste de América del Sur?", options: ["Pacífico","Atlántico","Índico","Ártico"], answer: "Pacífico"},
    {question: "¿En qué país se encuentra la torre Eiffel?", options: ["Francia","Alemania","Inglaterra","Italia"], answer: "Francia"},
    {question: "¿Cuál es la capital de México?", options: ["Guadalajara","Ciudad de México","Monterrey","Puebla"], answer: "Ciudad de México"},
    {question: "¿Qué país tiene la mayor población del mundo?", options: ["China","India","Estados Unidos","Indonesia"], answer: "China"},
    {question: "¿Cuál es la capital de Italia?", options: ["Roma","Milán","Venecia","Turín"], answer: "Roma"},
    {question: "¿Qué continente tiene más países?", options: ["África","Europa","Asia","América"], answer: "África"},
    {question: "¿Qué país tiene forma de bota en Europa?", options: ["Italia","Grecia","Portugal","Noruega"], answer: "Italia"},
    {question: "¿Cuál es el lago más grande de África?", options: ["Victoria","Tanganica","Malaui","Chad"], answer: "Victoria"},
  ],
  "Historia": [
    {question: "¿En qué año terminó la Segunda Guerra Mundial?", options: ["1945","1939","1918","1950"], answer: "1945"},
    {question: "¿Quién fue la primera presidenta de la Argentina? (histórica figura femenina conocida)", options: ["Isabel Perón","Evita Perón","María Estela Martínez de Perón","Cristina Fernández"], answer: "María Estela Martínez de Perón"},
    {question: "¿Qué antiguas civilizaciones construyeron pirámides en Mesoamérica?", options: ["Mayas y Aztecas","Romanos y Griegos","Vikingos y Celtas","Incas y Olmecas"], answer: "Mayas y Aztecas"},
    {question: "¿En qué año llegó Cristóbal Colón a América?", options: ["1492","1512","1488","1502"], answer: "1492"},
    {question: "¿Cuál fue la civilización que construyó Machu Picchu?", options: ["Inca","Maya","Azteca","Olmeca"], answer: "Inca"},
    {question: "¿Quién fue Napoleón Bonaparte?", options: ["Emperador francés","Rey de España","Presidente de EE. UU.","Faraón"], answer: "Emperador francés"},
    {question: "¿Qué evento marcó el inicio de la Revolución Francesa?", options: ["Toma de la Bastilla","Descubrimiento de América","Guerra de los Cien Años","Caída del Muro de Berlín"], answer: "Toma de la Bastilla"},
    {question: "¿En qué siglo se inventó la imprenta con tipos móviles por Gutenberg?", options: ["Siglo XV","Siglo XII","Siglo XVII","Siglo XIX"], answer: "Siglo XV"},
    {question: "¿Cuál fue el imperio que gobernó gran parte de Europa y América en el siglo XIX?", options: ["Imperio Británico","Imperio Mongol","Imperio Otomano","Imperio Ruso"], answer: "Imperio Británico"},
    {question: "¿Quién fue Cleopatra?", options: ["Reina de Egipto","Emperatriz romana","Reina de Inglaterra","Filósofa griega"], answer: "Reina de Egipto"},
    {question: "¿En qué año cayó el Muro de Berlín?", options: ["1989","1979","1999","1969"], answer: "1989"},
    {question: "¿Qué civilización habitó el valle del río Nilo en la antigüedad?", options: ["Egipcios","Mesopotámicos","Persas","Griegos"], answer: "Egipcios"},
    {question: "¿Quién lideró la independencia de la India del dominio británico?", options: ["Mahatma Gandhi","Jawaharlal Nehru","Nehru Gandhi","Subhas Chandra Bose"], answer: "Mahatma Gandhi"},
    {question: "¿Cuál fue la causa inmediata de la Primera Guerra Mundial?", options: ["Asesinato de Francisco Fernando","Revolución Rusa","Invasión de Polonia","Tratado de Versalles"], answer: "Asesinato de Francisco Fernando"},
    {question: "¿Qué imperio construyó la ciudad de Tikal?", options: ["Maya","Inca","Azteca","Olmeca"], answer: "Maya"},
    {question: "¿Quién descubrió América según la tradición europea?", options: ["Cristóbal Colón","Américo Vespucio","Leif Erikson","Vasco de Gama"], answer: "Cristóbal Colón"},
    {question: "¿Qué suceso marcó el inicio de la Edad Moderna?", options: ["Descubrimiento de América","Caída del Imperio Romano","Revolución Industrial","Ilustración"], answer: "Descubrimiento de América"},
    {question: "¿Quién fue Simón Bolívar?", options: ["Líder de la independencia en América del Sur","Rey europeo","Explorador portugués","Científico"], answer: "Líder de la independencia en América del Sur"},
    {question: "¿En qué año se firmó la Declaración de Independencia de Estados Unidos?", options: ["1776","1789","1812","1804"], answer: "1776"},
    {question: "¿Qué cultura precolombina desarrolló una escritura jeroglífica en Mesoamérica?", options: ["Maya","Inca","Azteca","Inca"], answer: "Maya"},
  ],
  "Matematicas": [
    {question: "¿Cuánto es 7 x 8?", options: ["54","56","58","60"], answer: "56"},
    {question: "¿Cuál es el resultado de 12 + 15?", options: ["26","27","28","29"], answer: "27"},
    {question: "¿Cuánto es 100 dividido por 4?", options: ["20","25","30","40"], answer: "25"},
    {question: "¿Qué figura tiene cuatro lados iguales y cuatro ángulos rectos?", options: ["Rectángulo","Rombo","Cuadrado","Trapecio"], answer: "Cuadrado"},
    {question: "¿Cuántos grados tiene un círculo completo?", options: ["180","360","90","270"], answer: "360"},
    {question: "¿Cuál es el número primo más pequeño?", options: ["1","2","3","5"], answer: "2"},
    {question: "¿Qué es la media aritmética?", options: ["Valor central","Promedio","Mediana","Moda"], answer: "Promedio"},
    {question: "¿Cuánto es 9 x 9?", options: ["81","72","99","90"], answer: "81"},
    {question: "¿Cuántos lados tiene un hexágono?", options: ["5","6","7","8"], answer: "6"},
    {question: "¿Qué es un ángulo recto?", options: ["45 grados","90 grados","180 grados","60 grados"], answer: "90 grados"},
    {question: "¿Cuál es el resultado de 15 - 7?", options: ["6","7","8","9"], answer: "8"},
    {question: "¿Qué número falta en la secuencia 2,4,6,? ", options: ["8","10","9","12"], answer: "8"},
    {question: "¿Cuánto es 5²?", options: ["10","20","25","30"], answer: "25"},
    {question: "¿Qué es un número par?", options: ["Divisible por 2","Divisible por 3","Divisible por 5","No divisible"], answer: "Divisible por 2"},
    {question: "¿Cuál es el perímetro de un rectángulo de lados 3 y 5?", options: ["16","15","8","12"], answer: "16"},
    {question: "¿Cuánto es 3 x 7?", options: ["20","21","18","24"], answer: "21"},
    {question: "¿Qué es la mediana en estadística?", options: ["Promedio","Valor central ordenado","Moda","Varianza"], answer: "Valor central ordenado"},
    {question: "¿Cuánto es 2³?", options: ["6","8","4","9"], answer: "8"},
    {question: "¿Qué representa el número pi aproximadamente?", options: ["2.14","3.14","4.13","3.41"], answer: "3.14"},
    {question: "¿Cuántos centímetros hay en un metro?", options: ["100","10","1000","50"], answer: "100"},
  ],
  "Ciencias": [
    {question: "¿Cuál es el planeta conocido como el planeta rojo?", options: ["Venus","Marte","Júpiter","Saturno"], answer: "Marte"},
    {question: "¿Qué gas respiramos principalmente?", options: ["Oxígeno","Nitrógeno","Dióxido de carbono","Hidrógeno"], answer: "Oxígeno"},
    {question: "¿Cuál es la fuente principal de energía de la Tierra?", options: ["Viento","Sol","Agua","Gas"], answer: "Sol"},
    {question: "¿Qué órgano bombea sangre por todo el cuerpo?", options: ["Pulmón","Hígado","Corazón","Riñón"], answer: "Corazón"},
    {question: "¿Qué animal es un mamífero?", options: ["Tortuga","Ballena","Pájaro","Pez"], answer: "Ballena"},
    {question: "¿Qué parte de la planta realiza la fotosíntesis principalmente?", options: ["Raíz","Hoja","Tallo","Flor"], answer: "Hoja"},
    {question: "¿Cuál es el estado del agua a 100 °C a nivel del mar?", options: ["Sólido","Líquido","Gas","Plasma"], answer: "Gas"},
    {question: "¿Qué vitamina produce el cuerpo con la luz solar?", options: ["Vitamina A","Vitamina C","Vitamina D","Vitamina B"], answer: "Vitamina D"},
    {question: "¿Qué unidad se usa para medir la masa?", options: ["Litro","Metro","Kilogramo","Segundo"], answer: "Kilogramo"},
    {question: "¿Qué instrumento se usa para observar objetos pequeños como células?", options: ["Telescopio","Microscopio","Termómetro","Barómetro"], answer: "Microscopio"},
    {question: "¿Cuál es el hueso más largo del cuerpo humano?", options: ["Fémur","Húmero","Tibia","Peroné"], answer: "Fémur"},
    {question: "¿Qué molécula contiene la información genética?", options: ["ARN","ADN","Proteína","Lípido"], answer: "ADN"},
    {question: "¿Qué es la gravedad?", options: ["Fuerza que atrae","Fuerza que repulsa","Energía térmica","Movimiento"], answer: "Fuerza que atrae"},
    {question: "¿Qué aparato usamos para medir la temperatura?", options: ["Barómetro","Higrómetro","Termómetro","Telescopio"], answer: "Termómetro"},
    {question: "¿Qué planeta es el más cercano al Sol?", options: ["Venus","Mercurio","Marte","Tierra"], answer: "Mercurio"},
    {question: "¿Qué es un ecosistema?", options: ["Un animal","Un hábitat interactivo entre seres vivos y su entorno","Una planta","Una roca"], answer: "Un hábitat interactivo entre seres vivos y su entorno"},
    {question: "¿Qué gas producen las plantas en la fotosíntesis?", options: ["Oxígeno","Nitrógeno","Dióxido de carbono","Helio"], answer: "Oxígeno"},
    {question: "¿Cuál es la unidad básica de la vida?", options: ["Molécula","Célula","Órgano","Sistema"], answer: "Célula"},
    {question: "¿Qué órgano filtra la sangre y produce orina?", options: ["Corazón","Hígado","Riñón","Pulmón"], answer: "Riñón"},
    {question: "¿Qué energía transforma una planta con la fotosíntesis?", options: ["Energía química a luz","Luz en energía química","Térmica en eléctrica","Mecánica en química"], answer: "Luz en energía química"},
  ],
  "Cine": [
    {question: "¿Quién dirigió 'E.T. el extraterrestre'?", options: ["Steven Spielberg","Martin Scorsese","Francis Ford Coppola","Christopher Nolan"], answer: "Steven Spielberg"},
    {question: "¿Qué película tiene a un tiburón como antagonista principal dirigida por Steven Spielberg?", options: ["Tiburón","La cosa","La niebla","Jaws"], answer: "Tiburón"},
    {question: "¿Quién dirigió 'Titanic'?", options: ["James Cameron","Ridley Scott","Quentin Tarantino","George Lucas"], answer: "James Cameron"},
    {question: "¿Qué actor interpretó a Jack en 'Titanic'?", options: ["Brad Pitt","Leonardo DiCaprio","Tom Cruise","Johnny Depp"], answer: "Leonardo DiCaprio"},
    {question: "¿Qué director es conocido por 'Pulp Fiction'?", options: ["Quentin Tarantino","Martin Scorsese","Alfred Hitchcock","Ridley Scott"], answer: "Quentin Tarantino"},
    {question: "¿Qué película animada es de Disney y cuenta la historia de un ratón como protagonista?", options: ["Bambi","La Cenicienta","Mickey Mouse: cortometrajes","Dumbo"], answer: "Dumbo"},
    {question: "¿Qué película de ciencia ficción dirigió Christopher Nolan y trata sobre sueños?", options: ["Origen","Interestelar","Memento","Tenet"], answer: "Origen"},
    {question: "¿Qué actor interpretó a Forrest Gump?", options: ["Tom Hanks","Will Smith","Bradley Cooper","Matt Damon"], answer: "Tom Hanks"},
    {question: "¿Qué película muestra a un abogado interpretado por Tom Cruise que defiende a un cliente acusado de asesinato?", options: ["A Few Good Men","Top Gun","Collateral","Rain Man"], answer: "A Few Good Men"},
    {question: "¿Qué director dirigió 'La lista de Schindler'?", options: ["Steven Spielberg","Roman Polanski","Mel Gibson","Clint Eastwood"], answer: "Steven Spielberg"},
    {question: "¿Qué película animada cuenta la historia de una vaca que quiere ser cantante? (película conocida)", options: ["Babe: el cerdito valiente","La gallina de los huevos de oro","Sing","Ferdinand"], answer: "Sing"},
    {question: "¿Qué saga espacial creó George Lucas?", options: ["Star Trek","Star Wars","Battlestar Galactica","Stargate"], answer: "Star Wars"},
    {question: "¿Quién interpretó a Harry Potter en las primeras películas?", options: ["Daniel Radcliffe","Elijah Wood","Freddie Highmore","Tom Felton"], answer: "Daniel Radcliffe"},
    {question: "¿Qué película protagoniza a un arqueólogo aventurero interpretado por Harrison Ford?", options: ["Indiana Jones","Jurassic Park","Blade Runner","The Patriot"], answer: "Indiana Jones"},
    {question: "¿Qué película de Pixar cuenta la amistad entre un robot y una niña en un mundo posapocalíptico?", options: ["Wall-E","Up","Toy Story","Ratatouille"], answer: "Wall-E"},
    {question: "¿Qué director es famoso por películas como 'Scorsese' y 'El lobo de Wall Street'?", options: ["Martin Scorsese","Quentin Tarantino","Christopher Nolan","Ron Howard"], answer: "Martin Scorsese"},
    {question: "¿Qué película trata sobre una familia de superhéroes con poderes distintos?", options: ["Los Increíbles","Los Vengadores","X-Men","Los Supersónicos"], answer: "Los Increíbles"},
    {question: "¿Qué actor interpretó a Tony Stark/Iron Man?", options: ["Chris Evans","Robert Downey Jr.","Chris Hemsworth","Mark Ruffalo"], answer: "Robert Downey Jr."},
    {question: "¿Qué película de animación tiene personajes que son juguetes que cobran vida?", options: ["Toy Story","Shrek","Ice Age","Monsters, Inc."], answer: "Toy Story"},
    {question: "¿Qué película cuenta la historia de un grupo de ladrones y un plan complejo dirigida por Christopher Nolan?", options: ["Inception","Heat","The Italian Job","Inside Man"], answer: "Inception"},
  ],
  "Futbol": [
    {question: "¿Qué país ganó la Copa Mundial de la FIFA 2018?", options: ["Francia","Croacia","Brasil","Alemania"], answer: "Francia"},
    {question: "¿Cuál es el máximo goleador histórico en la Copa Mundial? (Jugador reconocido)", options: ["Miroslav Klose","Pelé","Ronaldo","Lionel Messi"], answer: "Miroslav Klose"},
    {question: "¿En qué país se originó el fútbol moderno?", options: ["Inglaterra","España","Italia","Brasil"], answer: "Inglaterra"},
    {question: "¿Cuántos jugadores tiene un equipo en el campo (sin contar suplentes)?", options: ["9","10","11","12"], answer: "11"},
    {question: "¿Qué jugador es conocido como 'La Pulga' y ganó el Balón de Oro varias veces?", options: ["Cristiano Ronaldo","Neymar","Lionel Messi","Kylian Mbappé"], answer: "Lionel Messi"},
    {question: "¿Qué torneo continental juegan selecciones de Europa?", options: ["Copa América","Eurocopa","Copa Africana","Olimpiadas"], answer: "Eurocopa"},
    {question: "¿Qué país ganó la Copa Mundial 2014?", options: ["Alemania","Argentina","Brasil","España"], answer: "Alemania"},
    {question: "¿Qué posición se encarga principalmente de marcar goles?", options: ["Defensa","Delantero","Portero","Centrocampista"], answer: "Delantero"},
    {question: "¿En qué país juega Lionel Messi (club importante al que se mudó en 2021-2023)?", options: ["Argentina","Estados Unidos","Francia","España"], answer: "Francia"},
    {question: "¿Qué club tiene los colores rojo y blanco y es famoso en Inglaterra (Arsenal)?", options: ["Manchester United","Arsenal","Liverpool","Chelsea"], answer: "Arsenal"},
    {question: "¿Qué torneo enfrentan clubes campeones de cada continente a nivel mundial?", options: ["Mundial de Clubes","Champions League","Europa League","Copa Libertadores"], answer: "Mundial de Clubes"},
    {question: "¿Cuántos minutos dura un partido oficial de fútbol (sin tiempo extra)?", options: ["60","90","120","45"], answer: "90"},
    {question: "¿Qué país ganó la Copa América 2019?", options: ["Brasil","Argentina","Chile","Perú"], answer: "Brasil"},
    {question: "¿Qué jugador es famoso por su volea y juego en el Real Madrid, conocido por su apodo 'CR7'?", options: ["Lionel Messi","Cristiano Ronaldo","Sergio Ramos","Zidane"], answer: "Cristiano Ronaldo"},
    {question: "¿Qué torneo local es el más importante en Argentina?", options: ["La Liga","Premier League","LaLiga Argentina (Superliga)/Liga Profesional","Serie A"], answer: "LaLiga Argentina (Superliga)/Liga Profesional"},
    {question: "¿Qué posición defiende el arco de un equipo?", options: ["Portero","Defensa","Delantero","Centrocampista"], answer: "Portero"},
    {question: "¿Qué país ganó la Copa Mundial 2006?", options: ["Italia","Francia","España","Alemania"], answer: "Italia"},
    {question: "¿Qué es un penal en el fútbol?", options: ["Un tiro libre indirecto","Un tiro desde el punto penal tras falta dentro del área","Un saque de esquina","Un gol en propia puerta"], answer: "Un tiro desde el punto penal tras falta dentro del área"},
    {question: "¿Qué selección tiene a Pelé como figura histórica?", options: ["Brasil","Argentina","Uruguay","Italia"], answer: "Brasil"},
    {question: "¿Qué club italiano famoso juega en la ciudad de Turín?", options: ["AC Milan","Inter","Juventus","Napoli"], answer: "Juventus"},
  ],
  "Arte": [
    {question: "¿Quién pintó 'La última cena'?", options: ["Leonardo da Vinci","Pablo Picasso","Vincent van Gogh","Salvador Dalí"], answer: "Leonardo da Vinci"},
    {question: "¿Qué movimiento artístico es Salvador Dalí asociado con?", options: ["Impresionismo","Cubismo","Surrealismo","Romanticismo"], answer: "Surrealismo"},
    {question: "¿Qué pintor es famoso por sus girasoles y estilo posimpresionista?", options: ["Claude Monet","Pablo Picasso","Vincent van Gogh","Henri Matisse"], answer: "Vincent van Gogh"},
    {question: "¿Qué artista pintó 'Guernica'?", options: ["Pablo Picasso","Diego Rivera","Frida Kahlo","Joan Miró"], answer: "Pablo Picasso"},
    {question: "¿Qué técnica utiliza pigmentos aplicados sobre tela?", options: ["Escultura","Pintura","Grabado","Cerámica"], answer: "Pintura"},
    {question: "¿Qué forma de arte usa materiales tridimensionales?", options: ["Pintura","Escultura","Fotografía","Dibujo"], answer: "Escultura"},
    {question: "¿Quién es el autor de 'Mona Lisa'?", options: ["Raphael","Leonardo da Vinci","Michelangelo","Donatello"], answer: "Leonardo da Vinci"},
    {question: "¿Qué estilo caracteriza a Monet?", options: ["Surrealismo","Impresionismo","Cubismo","Barroco"], answer: "Impresionismo"},
    {question: "¿Qué país es conocido por la tradición del ukiyo-e en grabado?", options: ["China","Japón","Corea","Tailandia"], answer: "Japón"},
    {question: "¿Qué material es común para hacer esculturas clásicas?", options: ["Madera","Bronce","Tela","Papel"], answer: "Bronce"},
    {question: "¿Qué artista es famoso por sus esculturas como 'David'?", options: ["Donatello","Michelangelo","Bernini","Rodin"], answer: "Michelangelo"},
    {question: "¿Qué técnica artística usa luz y sombra para crear volumen?", options: ["Contrapposto","Sfumato","Pointillisme","Frottage"], answer: "Sfumato"},
    {question: "¿Qué corriente artística realizó retratos realistas en la España del Siglo de Oro?", options: ["Romanticismo","Barroco","Impresionismo","Cubismo"], answer: "Barroco"},
    {question: "¿Qué artista neerlandés es conocido por su estilo geométrico y colores puros (De Stijl)?", options: ["Mondrian","Van Gogh","Rembrandt","Vermeer"], answer: "Mondrian"},
    {question: "¿Qué elemento es básico en la pintura (línea, color, forma...)?", options: ["Movimiento","Luz","Línea","Sonido"], answer: "Línea"},
    {question: "¿Qué artista mexicana es conocida por sus autorretratos y su vida destacada?", options: ["Frida Kahlo","Diego Rivera","Remedios Varo","Leonora Carrington"], answer: "Frida Kahlo"},
    {question: "¿Qué estilo se caracteriza por formas geométricas y múltiples perspectivas (inició Picasso)?", options: ["Impresionismo","Cubismo","Surrealismo","Realismo"], answer: "Cubismo"},
    {question: "¿Qué corriente buscaba revivir modelos clásicos y armonía del Renacimiento?", options: ["Barroco","Neoclasicismo","Romanticismo","Gótico"], answer: "Neoclasicismo"},
    {question: "¿Qué material usaban los antiguos escultores griegos con frecuencia?", options: ["Yeso","Bronce","Plástico","Cartón"], answer: "Bronce"},
    {question: "¿Qué artista pintó escenas mitológicas y religiosas en la Capilla Sixtina?", options: ["Leonardo da Vinci","Michelangelo","Raphael","Donatello"], answer: "Michelangelo"},
  ],
  "Literatura": [
    {question: "¿Quién escribió 'Cien años de soledad'?", options: ["Gabriel García Márquez","Julio Cortázar","Mario Vargas Llosa","Isabel Allende"], answer: "Gabriel García Márquez"},
    {question: "¿Quién es el autor de 'Don Quijote de la Mancha'?", options: ["Miguel de Cervantes","Lope de Vega","Gustavo Adolfo Bécquer","Federico García Lorca"], answer: "Miguel de Cervantes"},
    {question: "¿Qué género es 'Romeo y Julieta' de Shakespeare?", options: ["Comedia","Tragedia","Novela","Ensayo"], answer: "Tragedia"},
    {question: "¿Qué poeta escribió 'ODas' y 'La Eneida' (autor clásico)?", options: ["Homero","Virgilio","Píndaro","Safo"], answer: "Virgilio"},
    {question: "¿Quién escribió 'La metamorfosis' sobre un hombre que se transforma en insecto?", options: ["Franz Kafka","Albert Camus","Thomas Mann","Hermann Hesse"], answer: "Franz Kafka"},
    {question: "¿Qué escritora chilena ganó el Premio Nobel de Literatura en 1945? (nota: pregunta general sobre autores famosos)", options: ["Gabriela Mistral","Isabel Allende","Laura Esquivel","Pilar del Río"], answer: "Gabriela Mistral"},
    {question: "¿Qué es una novela?", options: ["Un poema largo","Una obra de teatro","Una narración extensa en prosa","Un ensayo"], answer: "Una narración extensa en prosa"},
    {question: "¿Quién escribió 'La Odisea'?", options: ["Homero","Sófocles","Platón","Aristóteles"], answer: "Homero"},
    {question: "¿Qué autor escribió 'Rayuela'?", options: ["Gabriel García Márquez","Julio Cortázar","Mario Vargas Llosa","Carlos Fuentes"], answer: "Julio Cortázar"},
    {question: "¿Qué dispositivo literario repite sonidos al inicio de palabras cercanas?", options: ["Metáfora","Aliteración","Hipérbole","Ironía"], answer: "Aliteración"},
    {question: "¿Quién escribió 'El principito'?", options: ["Antoine de Saint-Exupéry","Victor Hugo","Jules Verne","Albert Camus"], answer: "Antoine de Saint-Exupéry"},
    {question: "¿Qué es un poema?", options: ["Un texto escrito en prosa","Un texto corto con rima y ritmo","Una obra teatral","Un ensayo académico"], answer: "Un texto corto con rima y ritmo"},
    {question: "¿Qué autor argentino escribió 'Rayuela'?", options: ["Jorge Luis Borges","Julio Cortázar","Ricardo Piglia","Adolfo Bioy Casares"], answer: "Julio Cortázar"},
    {question: "¿Qué obra es atribuida a Homero?',", options: ["La Ilíada","Cien años de soledad","Don Quijote","El Quijote"], answer: "La Ilíada"},
    {question: "¿Qué recurso compara dos cosas usando 'como' o 'cual'?", options: ["Metáfora","Símil","Personificación","Hipérbole"], answer: "Símil"},
    {question: "¿Qué premio literario es uno de los más prestigiosos a nivel internacional?", options: ["Premio Booker","Premio Goncourt","Premio Cervantes","Premio Nobel de Literatura"], answer: "Premio Nobel de Literatura"},
    {question: "¿Qué autor es conocido por cuentos fantásticos como 'Ficciones'?", options: ["Jorge Luis Borges","Julio Cortázar","Gabriel García Márquez","Pablo Neruda"], answer: "Jorge Luis Borges"},
    {question: "¿Qué palabra define la voz del narrador en una novela (primera/tercera persona)?", options: ["Tono","Perspectiva","Argumento","Tema"], answer: "Perspectiva"},
    {question: "¿Quién escribió 'Veinte poemas de amor y una canción desesperada'?", options: ["Pablo Neruda","Federico García Lorca","Octavio Paz","César Vallejo"], answer: "Pablo Neruda"},
    {question: "¿Qué es un protagonista?", options: ["El personaje principal de una historia","El narrador","El antagonista","Un personaje secundario"], answer: "El personaje principal de una historia"},
  ],
  "Cultura General": [
    {question: "¿Cuántos colores tiene el arcoíris según el espectro clásico?", options: ["6","7","8","5"], answer: "7"},
    {question: "¿Cuál es la moneda oficial de Japón?", options: ["Yuan","Yen","Dólar","Euro"], answer: "Yen"},
    {question: "¿En qué año llegó el hombre a la Luna por primera vez?", options: ["1969","1959","1979","1989"], answer: "1969"},
    {question: "¿Qué instrumento musical tiene teclas y pedales y es común en conciertos sinfónicos?", options: ["Guitarra","Violín","Piano","Flauta"], answer: "Piano"},
    {question: "¿Cuál es el idioma con más hablantes nativos en el mundo?", options: ["Inglés","Español","Chino mandarín","Hindi"], answer: "Chino mandarín"},
    {question: "¿Qué red social se hizo famosa por mensajes cortos y ahora se llama X?", options: ["Facebook","Instagram","Twitter","LinkedIn"], answer: "Twitter"},
    {question: "¿Qué día se celebra el Año Nuevo en la mayoría del mundo occidental?", options: ["25 de diciembre","31 de diciembre/1 de enero","14 de febrero","5 de mayo"], answer: "31 de diciembre/1 de enero"},
    {question: "¿Qué dispositivo se usa para tomar fotografías digitales comúnmente?", options: ["Teléfono móvil","Radio","Televisor","Proyector"], answer: "Teléfono móvil"},
    {question: "¿Qué forma geométrica tiene 3 lados?", options: ["Cuadrado","Triángulo","Pentágono","Hexágono"], answer: "Triángulo"},
    {question: "¿Cómo se llama el proceso de convertir agua en vapor por calentamiento?", options: ["Condensación","Evaporación","Sublimación","Solidificación"], answer: "Evaporación"},
    {question: "¿Qué planeta está más cerca del Sol?", options: ["Mercurio","Venus","Tierra","Marte"], answer: "Mercurio"},
    {question: "¿Qué es una brújula usada para orientación?", options: ["Un instrumento para medir temperatura","Un instrumento que señala el norte","Un mapa","Una linterna"], answer: "Un instrumento que señala el norte"},
    {question: "¿Qué color resulta de mezclar rojo y blanco?", options: ["Rosa","Naranja","Morado","Marrón"], answer: "Rosa"},
    {question: "¿Qué letra se usa para representar la velocidad en física frecuentemente?", options: ["v","m","t","s"], answer: "v"},
    {question: "¿Qué aparato se usa para cocinar y calentar alimentos por microondas?", options: ["Horno convencional","Microondas","Parrilla","Freidora"], answer: "Microondas"},
    {question: "¿Qué nombre recibe el deporte que combina esquí y tiro con rifle?", options: ["Biatlón","Pentatlón","Triatlón","Decatlón"], answer: "Biatlón"},
    {question: "¿Cuál es el símbolo químico del agua?", options: ["O2","H2O","CO2","NaCl"], answer: "H2O"},
    {question: "¿Cuál es el planeta más grande del sistema solar?", options: ["Saturno","Júpiter","Urano","Neptuno"], answer: "Júpiter"},
    {question: "¿Qué nombre recibe el proceso de leer y escribir código para crear software?", options: ["Programación","Diseño","Redacción","Cocina"], answer: "Programación"},
    {question: "¿Qué evento mundial reúne a atletas de muchos países cada cuatro años?", options: ["Copa del Mundo","Eurocopa","Juegos Olímpicos","Super Bowl"], answer: "Juegos Olímpicos"},
  ],
};


let currentQuestion = null;
let timer = null;
let timeLeft = 15;
let correctCount = 0;
let incorrectCount = 0;

const canvas = document.getElementById("ruleta");
const ctx = canvas.getContext("2d");
const size = canvas.width;
const center = size/2;
let anguloActual = 0;
let girando = false;

const spinButton = document.getElementById("spin-button");
const rouletteArea = document.getElementById("roulette-area");
const questionArea = document.getElementById("question-area");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const timerDisplay = document.getElementById("timer-display");
const spinFeedback = document.getElementById("spin-feedback");
const correctSpan = document.getElementById("correct-count");
const incorrectSpan = document.getElementById("incorrect-count");
const feedbackElement = document.getElementById("feedback");

const segments = categories.length;
const segmentAngle = (2*Math.PI)/segments;

function dibujarRuleta(baseAngle=0){
  ctx.clearRect(0,0,size,size);
  for(let i=0;i<segments;i++){
    const start = i*segmentAngle + baseAngle;
    const end = start + segmentAngle;
    ctx.beginPath();
    ctx.moveTo(center,center);
    ctx.arc(center,center,center,start,end);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    ctx.save();
    ctx.translate(center,center);
    ctx.rotate(start + segmentAngle/2);
    ctx.textAlign = "right";
    ctx.fillStyle = "#000";
    ctx.font = "bold 14px Montserrat, sans-serif";
    const label = categories[i].replace(/_/g," ").replace(/([A-Z])/g," $1").trim();
    ctx.fillText(label, center - 12, 10);
    ctx.restore();
  }
// Flecha a la derecha, con la punta mirando hacia el centro (izquierda)
ctx.beginPath();
ctx.moveTo(size - 36, center);           // punta hacia la izquierda (hacia el centro)
ctx.lineTo(size - 12, center - 15);      // parte superior de la base (más a la derecha)
ctx.lineTo(size - 12, center + 15);      // parte inferior de la base
ctx.closePath();
ctx.fillStyle = "#ffffff";
ctx.fill();


}

function animacionGiro(totalAngle, duration=4200, onComplete=null){
  const inicio = performance.now();
  const inicial = anguloActual;
  const objetivo = anguloActual + totalAngle;
  function animar(now){
    const t = Math.min(1,(now - inicio)/duration);
    const ease = 1 - Math.pow(1 - t, 3);
    anguloActual = inicial + (objetivo - inicial)*ease;
    dibujarRuleta(anguloActual);
    if(t<1) requestAnimationFrame(animar);
    else {
      anguloActual = objetivo % (2*Math.PI);
      dibujarRuleta(anguloActual);
      if(onComplete) onComplete();
    }
  }
  requestAnimationFrame(animar);
}

spinButton.addEventListener("click", ()=>{ if(!girando) startSpin(); });

function startSpin(){
  if(girando) return;
  girando = true;
  spinButton.disabled = true;
  spinFeedback.textContent = `Puntuación: ${correctCount} aciertos - ${incorrectCount} errores. Girando...`;
  const winningIndex = Math.floor(Math.random()*segments);
  const segmentCenter = winningIndex*segmentAngle + segmentAngle/2;
  const extra = (Math.floor(Math.random()*3)+4) * 2*Math.PI;
  const currentMod = (anguloActual % (2*Math.PI) + 2*Math.PI) % (2*Math.PI);
  const needed = (2*Math.PI - ((currentMod + segmentCenter) % (2*Math.PI)));
  const totalRotation = extra + needed;
  animacionGiro(totalRotation,4200,()=>{
    girando = false;
    spinButton.disabled = false;
    const landedIndex = Math.floor(((anguloActual % (2*Math.PI)) / (2*Math.PI)) * segments);
    const chosenCategory = categories[(segments - 1 - landedIndex + segments) % segments];
    loadQuestionByCategory(chosenCategory);
  });
}

function loadQuestionByCategory(category){
  const list = allTriviaQuestions[category];
  if(!list || list.length===0){
    const remaining = Object.values(allTriviaQuestions).flat().length;
    if(remaining>0){
      spinFeedback.textContent = `No quedan preguntas en ${category}. Girando otra vez...`;
      setTimeout(()=> startSpin(),900);
    } else {
      endGame();
    }
    return;
  }
  const idx = Math.floor(Math.random()*list.length);
  currentQuestion = list[idx];
  list.splice(idx,1);
  rouletteArea.style.display = "none";
  questionArea.style.display = "block";
  questionText.textContent = `[${category}] ${currentQuestion.question}`;
  optionsContainer.innerHTML = "";
  feedbackElement.textContent = "";
  const shuffled = [...currentQuestion.options];
  shuffleArray(shuffled);
  shuffled.forEach((opt,i)=>{
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.setAttribute("data-option-letter", ['A','B','C','D'][i]||'');
    btn.addEventListener("click", ()=> checkAnswer(btn,opt,currentQuestion.answer));
    optionsContainer.appendChild(btn);
  });
  startTimer();
}

function startTimer(){
  timeLeft = 15;
  if(timer) clearInterval(timer);
  timerDisplay.textContent = `Tiempo: ${timeLeft}`;
  timerDisplay.classList.remove("time-low");
  timer = setInterval(()=>{
    timeLeft--;
    timerDisplay.textContent = `Tiempo: ${timeLeft}`;
    if(timeLeft<=5) timerDisplay.classList.add("time-low");
    if(timeLeft<=0){ clearInterval(timer); handleTimeout(); }
  },1000);
}
function stopTimer(){ clearInterval(timer); timer=null; timerDisplay.classList.remove("time-low"); }

function handleTimeout(){
  if(!currentQuestion) return;
  stopTimer();
  incorrectCount++;
  incorrectSpan.textContent = incorrectCount;
  document.querySelectorAll('.option-btn').forEach(b=>b.disabled=true);
  feedbackElement.textContent = `Tiempo agotado. La respuesta correcta era: ${currentQuestion.answer}.`;
  document.querySelectorAll('.option-btn').forEach(btn=>{ if(btn.textContent===currentQuestion.answer) btn.classList.add('correct'); });
  currentQuestion = null;
  setTimeout(()=> endGame(),2000);
}

function checkAnswer(button, selected, correct){
  stopTimer();
  document.querySelectorAll('.option-btn').forEach(b=>b.disabled=true);
  if(selected===correct){
    button.classList.add('correct');
    feedbackElement.textContent = "Correcto.";
    correctCount++;
    correctSpan.textContent = correctCount;
    currentQuestion = null;
    setTimeout(autoSpinOrEndGame,1500);
  } else {
    button.classList.add('incorrect');
    feedbackElement.textContent = `Incorrecto. La respuesta correcta era: ${correct}.`;
    incorrectCount++;
    incorrectSpan.textContent = incorrectCount;
    document.querySelectorAll('.option-btn').forEach(b=>{ if(b.textContent===correct) b.classList.add('correct'); });
    currentQuestion = null;
    setTimeout(()=> endGame(),1200);
  }
}

function autoSpinOrEndGame(){
  const remaining = Object.values(allTriviaQuestions).flat().length;
  if(remaining===0){ endGame(); return; }
  questionArea.style.display = "none";
  rouletteArea.style.display = "flex";
  spinFeedback.textContent = `Puntuación: ${correctCount} aciertos - ${incorrectCount} errores.`;
  spinButton.disabled = false;
  setTimeout(()=> startSpin(),900);
}

function endGame(){
  questionArea.style.display = "none";
  rouletteArea.style.display = "flex";
  rouletteArea.innerHTML = `
    <div class="summary-card" style="background:#000;border-radius:12px;padding:28px;box-shadow:0 0 24px rgba(255,255,255,0.15);">
      <h2>🎉 ¡Fin del juego!</h2>
      <p>Preguntas jugadas: ${correctCount + incorrectCount}</p>
      <p class="score-correct">✅ Aciertos: ${correctCount}</p>
      <p class="score-incorrect">❌ Errores: ${incorrectCount}</p>
      <p class="feedback-final">
        🎊 <strong>¡Felicitaciones y gracias por jugar!</strong><br><br>
        🔄 Para volver a jugar, presiona <strong>F5</strong>.
      </p>
    </div>
  `;
}

function shuffleArray(arr){ for(let i=arr.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]]; } return arr; }

document.addEventListener("DOMContentLoaded", ()=>{
  dibujarRuleta(0);
  rouletteArea.style.display = "flex";
  questionArea.style.display = "none";
});
