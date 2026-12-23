export type Faq = { q: string; a: string };
export const faqs: Record<string, Faq[]> = {
	"cuanto-rinde-una-cubeta-de-pintura-de-19-litros": [
		{ q: "¿Cuántos metros cuadrados rinde una cubeta de 19 litros?", a: "De 55 a 90 m² a dos manos, según la calidad de la pintura, sobre muro liso y sellado. A una mano rinde el doble." },
		{ q: "¿Cuántas cubetas necesito para 100 m²?", a: "Con una pintura de 8 m² por litro necesitas 27,5 litros a dos manos: una cubeta de 19 litros, dos galones de 4 litros y un litro suelto. Con una de 10 m² por litro bastan 22 litros: una cubeta y tres litros, o una cubeta y un galón." },
		{ q: "¿Cuánto rinde un galón de pintura de 4 litros?", a: "De 12 a 19 m² a dos manos en muro liso y sellado. Para una recámara de 3 × 3 m hacen falta dos galones." },
		{ q: "¿Cuántos galones tiene una cubeta de 19 litros?", a: "4,75 galones mexicanos de 4 litros, o 5 galones estadounidenses de 3,785 litros." },
	],
	"cuanto-barniz-necesito": [
		{ q: "¿Cuánto barniz lleva una puerta?", a: "Una puerta interior por las dos caras, con marco y cantos, necesita 0,75 L a dos manos y 1 L a tres manos, con un barniz que rinda 12 m² por litro." },
		{ q: "¿Cuántos metros cuadrados cubre un litro de barniz?", a: "Entre 10 y 14 m² por mano en la mayoría de los barnices. En madera nueva y porosa rinde menos, sobre todo en la primera mano." },
		{ q: "¿Cuántas manos de barniz hay que dar?", a: "Dos en piezas de interior con poco roce y tres en puertas, mesas y muebles de uso diario. Lija suavemente entre manos." },
	],
	"pintura-mate-satinada-o-brillante": [
		{ q: "¿Qué pintura es mejor para las paredes de casa, mate o satinada?", a: "En salones y dormitorios suele ser mejor la mate, porque disimula las imperfecciones. La satinada se limpia mejor y se usa en cocinas, baños y zonas de mucho roce." },
		{ q: "¿La pintura brillante se limpia mejor?", a: "Sí, es muy lavable, pero marca cualquier irregularidad de la pared y refleja mucho la luz, por lo que se reserva sobre todo para puertas, rodapiés y carpintería." },
		{ q: "¿Se puede pintar el techo con pintura satinada?", a: "No es lo habitual: el brillo refleja la luz y delata las marcas del rodillo. Para techos se recomienda pintura mate." },
	],
	"pintar-una-pared-con-humedad-o-moho": [
		{ q: "¿Se puede pintar una pared con humedad?", a: "Solo cuando se ha eliminado la causa y la pared está seca. Pintar sobre humedad activa hace que reaparezcan manchas, ampollas o moho." },
		{ q: "¿La pintura antimoho elimina la humedad?", a: "No. Ayuda a que el moho tarde más en aparecer sobre una superficie seca y limpia, pero no sustituye a reparar la causa ni a ventilar." },
		{ q: "¿Cómo sé si es condensación o filtración?", a: "La condensación da moho negro en esquinas y paredes frías, sobre todo en invierno. La filtración deja una mancha con borde definido que crece tras llover o al usar una instalación." },
	],
	"cuanto-tarda-en-secar-el-yeso-antes-de-pintar": [
		{ q: "¿Cuánto hay que esperar para pintar yeso nuevo?", a: "Entre 3 días y 1 semana en un enlucido fino y hasta 4 semanas en capas gruesas. Lo importante es que esté seco por completo y de color uniforme." },
		{ q: "¿Cómo sé si el yeso está seco?", a: "Tiene un color claro y uniforme, se siente seco al tacto y, si pegas un plástico 24 a 48 horas, no se empaña ni se oscurece la zona." },
		{ q: "¿Hay que dar imprimación al yeso nuevo?", a: "Sí, un fijador o imprimación selladora: el yeso absorbe mucho y de forma desigual, y sin sellar gasta más pintura y queda con brillos distintos." },
	],
	"cuanta-imprimacion-necesito": [
		{ q: "¿Cuántos m² cubre un litro de imprimación?", a: "Entre 8 y 12 m² por litro, según el tipo de imprimación y lo absorbente que sea la pared. El dato exacto está en el envase." },
		{ q: "¿Cuántas capas de imprimación hay que dar?", a: "Normalmente una sola. Dar dos solo suma coste y tiempo de espera." },
		{ q: "¿Cuánta imprimación necesito para 40 m² de pared?", a: "Unos 4,5 L con un rendimiento de 10 m²/L, incluido el 10 % de margen." },
	],
	"clases-de-pintura-une-en-13300": [
		{ q: "¿Qué clase de frote húmedo es mejor?", a: "La clase 1: pierde menos de 5 µm de película tras 200 ciclos de frote. La clase 5 es la peor y solo se ensaya con 40 ciclos." },
		{ q: "¿Qué significa clase 2 de poder cubriente?", a: "Que la pintura tiene una relación de contraste de entre el 98 % y el 99,5 % con el rendimiento indicado por el fabricante, por ejemplo 7 m²/L." },
		{ q: "¿Qué rendimiento uso en la calculadora si la etiqueta trae clase y m²/L?", a: "El rendimiento que declara el fabricante junto a la clase, porque es con el que consigue esa cubrición." },
	],
	"cuantos-litros-de-pintura-por-m2": [
		{ q: "¿Cuántos m² pinta un litro de pintura?", a: "En una pared lisa ya pintada, un litro de pintura plástica cubre entre 10 y 14 m². En superficies porosas o de gotelé rinde bastante menos, entre 5 y 8 m²." },
		{ q: "¿Hay que añadir margen al calcular los litros?", a: "Sí. Lo habitual es sumar un 10 % para esquinas, retoques y pérdidas; es mejor que sobre un poco a quedarse corto a mitad de pared." },
		{ q: "¿Dónde veo el rendimiento exacto de mi pintura?", a: "En el envase o en la ficha técnica del fabricante. Es el dato definitivo, porque cambia entre productos." },
	],
	"cuanta-pintura-para-una-habitacion": [
		{ q: "¿Cuánta pintura necesito para una habitación de 12 m²?", a: "Para una habitación de tamaño medio, unos 8 litros si pintas paredes y techo con dos capas." },
		{ q: "¿Cuántos botes tengo que comprar?", a: "Para unos 8 litros sirven dos botes de 4 L, o uno de 5 L y otro de 4 L. Compra todo a la vez para que el tono sea igual." },
		{ q: "¿Descuento las puertas y las ventanas?", a: "Sí. Una puerta estándar ronda 1,6 m² y una ventana mediana 1,5 m². En la calculadora usa «+ Puerta» y «+ Ventana» en cada pared." },
	],
	"cuanta-pintura-para-gotele": [
		{ q: "¿Cuántos m² pinta un litro sobre gotelé?", a: "Entre 5 y 7 m² por litro, casi la mitad que en una pared lisa ya pintada." },
		{ q: "¿Cuánta pintura necesito para 30 m² de gotelé?", a: "Con 6 m²/L y dos capas, unos 11 litros contando un 10 % de margen." },
		{ q: "¿Qué rodillo se usa para pintar gotelé?", a: "Uno de pelo largo, para que la pintura llegue a los huecos del relieve." },
	],
	"cuantas-manos-de-pintura-dar": [
		{ q: "¿Cuántas manos de pintura hay que dar?", a: "Lo habitual son dos. Una sola suele dejar zonas poco cubiertas o con distinto brillo." },
		{ q: "¿Cuándo hacen falta tres manos?", a: "Al pasar de un color muy oscuro o saturado a uno claro sin imprimación, o si se ven transparencias tras la segunda mano." },
		{ q: "¿Cuánto hay que esperar entre una mano y otra?", a: "En pinturas plásticas suele ser de 2 a 4 horas, pero hay que seguir lo que indique el envase." },
	],
	"cuanta-pintura-para-un-techo": [
		{ q: "¿Cuánta pintura necesito para un techo de 20 m²?", a: "Unos 3,7 litros a dos capas con un rendimiento de 12 m²/L, así que te llega con un bote de 4 L." },
		{ q: "¿Se pinta antes el techo o las paredes?", a: "Primero el techo: las salpicaduras se tapan después al pintar las paredes." },
		{ q: "¿Una capa o dos en el techo?", a: "Lo normal son dos capas para que no queden marcas de rodillo." },
	],
	"cuantos-metros-pinta-un-bote-de-pintura": [
		{ q: "¿Cuántos m² pinta un bote de 15 litros?", a: "Con un rendimiento de 12 m²/L, unos 180 m² con una capa o unos 90 m² con dos capas." },
		{ q: "¿Cuántos m² se pintan con 4 litros?", a: "Unos 48 m² con una capa o 24 m² con dos capas, que es lo que da para una habitación pequeña." },
		{ q: "¿Y si la pared es de gotelé?", a: "Las cifras se reducen a la mitad: un bote de 15 L cubriría unos 90 m² con una capa y unos 45 m² con dos." },
	],
	"cuanta-pintura-para-una-fachada": [
		{ q: "¿Cuánto rinde un litro de pintura en una fachada?", a: "Como orientación, entre 5 y 8 m² por litro, porque son superficies rugosas y absorbentes." },
		{ q: "¿Cuánta pintura necesito para una fachada de 8 × 6 m?", a: "Con unos 42 m² pintables y 6 m²/L a dos capas, unos 15,4 litros." },
		{ q: "¿Cuándo es mejor pintar una fachada?", a: "Con tiempo seco, sin sol directo y sin riesgo de lluvia en las horas siguientes." },
	],
	"pintar-sobre-pared-oscura": [
		{ q: "¿Cuántas manos hacen falta para pintar de claro una pared oscura?", a: "Con pintura normal, tres o más. Con una buena imprimación cubriente, a menudo bastan dos de acabado." },
		{ q: "¿Es mejor usar imprimación?", a: "Sí, suele ser la opción que más tiempo y pintura ahorra. Muchos fabricantes recomiendan tintarla con un tono parecido al color final." },
		{ q: "¿Qué colores cuestan más de tapar?", a: "Los saturados: rojos intensos, azules marinos y negros." },
	],
	"cuanto-tarda-en-secar-la-pintura": [
		{ q: "¿Cuánto tarda en secar la pintura plástica de interior?", a: "Se seca al tacto en aproximadamente una hora, se puede dar la siguiente mano a las 2-4 horas y tarda unas semanas en curar del todo." },
		{ q: "¿Qué hace que la pintura tarde más en secar?", a: "La humedad alta, la poca ventilación, el frío (por debajo de unos 10 °C) y las capas gruesas." },
		{ q: "¿Cuándo puedo limpiar la pared recién pintada?", a: "Evita fregarla durante los primeros días, hasta que la pintura esté bien curada." },
	],
	"pintura-para-cocina-y-bano": [
		{ q: "¿Qué pintura se usa en un baño o una cocina?", a: "Una pintura lavable con protección antimoho o antihumedad; en cocinas, además, resistente a la grasa y al vapor." },
		{ q: "¿Se puede pintar sobre una pared húmeda?", a: "No. Hay que dejarla secar por completo; si no, atrapas la humedad bajo la pintura." },
		{ q: "¿Cómo calculo la pintura si hay azulejos?", a: "Resta la superficie alicatada: solo pintas la zona sin azulejos." },
	],
	"litros-de-pintura-para-un-salon": [
		{ q: "¿Cuánta pintura necesito para un salón de 5 × 4 m?", a: "Unos 9 litros para las paredes (40,4 m² a pintar) y 4,5 litros para el techo, a dos capas." },
		{ q: "¿Puedo usar la misma pintura en paredes y techo?", a: "Sí, y así compras un solo bote grande. Aun así, la pintura específica de techos suele salpicar menos." },
		{ q: "¿Qué botes compro?", a: "Un bote de 15 L, o uno de 10 L más uno de 4 L, comprados a la vez para que el tono sea idéntico." },
	],
	"cuanta-pintura-para-un-dormitorio": [
		{ q: "¿Cuánta pintura necesito para un dormitorio de 3 × 4 m?", a: "Unos 7,5 litros para las paredes y 3 litros para el techo, a dos capas." },
		{ q: "¿Qué bote compro para un dormitorio?", a: "Uno de 10 L, o uno de 5 L más otro de 4 L. Para el techo basta un bote de 4 L." },
		{ q: "¿Qué colores van bien en un dormitorio?", a: "Los claros y mates dan sensación de amplitud y disimulan imperfecciones." },
	],
	"cuanta-pintura-para-un-pasillo": [
		{ q: "¿Cuánta pintura necesito para un pasillo de 1 × 5 m?", a: "Unos 6 litros a dos capas, contando tres puertas, porque un pasillo tiene mucha pared." },
		{ q: "¿Qué pintura conviene en un pasillo?", a: "Una lavable, porque se roza y se mancha más que otras estancias." },
		{ q: "¿Qué herramienta uso en un pasillo estrecho?", a: "Un rodillo pequeño y una brocha para las zonas junto a puertas y marcos." },
	],
	"cuanta-pintura-para-una-pared": [
		{ q: "¿Cuánta pintura necesito para una pared de 4 × 2,5 m?", a: "Unos 2,5 litros a dos capas con una pintura que rinda 10 m²/L." },
		{ q: "¿Qué bote compro para una sola pared?", a: "Uno de 1 o 2 litros suele bastar para una pared aislada, por ejemplo una de acento." },
		{ q: "¿Descuento la puerta o la ventana de la pared?", a: "Sí, resta su superficie: una puerta ronda 1,6 m² y una ventana 1,5 m²." },
	],
	"cuanta-pintura-para-el-techo-de-un-salon": [
		{ q: "¿Cuánta pintura necesito para el techo de un salón de 5 × 4 m?", a: "Unos 4,5 litros a dos capas, con un rendimiento de 10 m²/L." },
		{ q: "¿Rinde más la pintura específica para techos?", a: "Suele rendir algo más, porque es más espesa y no gotea." },
		{ q: "¿Puedo dar una sola capa en el techo?", a: "Si el techo ya es blanco y está en buen estado, una capa puede bastar." },
	],
	"como-pintar-un-techo-sin-marcas": [
		{ q: "¿Por qué se me marca el techo al pintarlo?", a: "Casi siempre por parar a mitad y retomar cuando la pintura ya está seca, o por cargar demasiada pintura de golpe." },
		{ q: "¿Qué rodillo conviene para un techo liso?", a: "Uno de pelo medio-corto, de 10 a 12 mm, mejor con pértiga." },
		{ q: "¿Cuándo doy la segunda capa?", a: "Cuando esté seca al tacto, normalmente a las 4-6 horas según el envase, y en sentido perpendicular a la primera." },
	],
	"pintura-para-techo-con-manchas-de-humedad": [
		{ q: "¿Puedo pintar directamente sobre una mancha de humedad?", a: "No. Hay que arreglar la causa, dejar secar, limpiar el moho y sellar la mancha antes de pintar; si no, reaparece." },
		{ q: "¿Qué imprimación uso para sellar la mancha?", a: "Una imprimación selladora antimanchas o bloqueadora, y después pintura antimoho o específica para techos a dos capas." },
		{ q: "¿Cuándo debo llamar a un profesional?", a: "Si las manchas vuelven, o si el techo está blando o se desprende, porque puede haber una filtración o un problema de estructura." },
	],
	"cuantos-litros-trae-un-galon-de-pintura": [
		{ q: "¿Cuántos litros tiene un galón de pintura?", a: "Un galón estadounidense son 3,785 litros y uno británico, 4,546 litros." },
		{ q: "¿Cuántos m² pinta un galón?", a: "Con un rendimiento de 10 m²/L, unos 38 m² a una capa o unos 19 m² a dos capas." },
		{ q: "¿Cómo paso de galones a litros?", a: "Multiplica los galones por 3,785. Para pasar de litros a galones, divide entre 3,785." },
	],
	"cuantos-litros-de-pintura-necesito": [
		{ q: "¿Cuántos litros de pintura necesito para 50 m²?", a: "Unos 11 litros a dos capas en una pared normal (10 m²/L), con un 10 % de margen." },
		{ q: "¿Y para 100 m²?", a: "Unos 22 litros a dos capas con el mismo rendimiento." },
		{ q: "¿Qué fórmula uso para calcularlo?", a: "litros = (superficie ÷ rendimiento) × capas × 1,10. La superficie es la de pared que vas a pintar, sin puertas ni ventanas." },
	],
	"rendimiento-de-la-pintura-plastica-por-litro": [
		{ q: "¿Cuántos m² rinde un litro de pintura plástica?", a: "Entre 10 y 14 m² por litro en una pared lisa ya pintada, y entre 5 y 7 m² en gotelé o superficies porosas." },
		{ q: "¿Dónde veo el rendimiento exacto de mi pintura?", a: "En la etiqueta del bote o en la ficha técnica del fabricante. Es el dato definitivo." },
		{ q: "¿El rendimiento es por capa?", a: "Sí. El rendimiento indicado es por cada capa de pintura; para dos capas, necesitas el doble." },
	],
	"pintura-plastica-acrilica-y-vinilica-diferencias": [
		{ q: "¿La pintura plástica es al agua?", a: "Sí. En España, «pintura plástica» es el nombre habitual de la pintura al agua para paredes y techos." },
		{ q: "¿Qué diferencia hay entre pintura vinílica y acrílica?", a: "En general, la vinílica es más económica y de uso interior, y la acrílica es más resistente y lavable y se usa también en exterior." },
		{ q: "¿Qué pintura uso en cocina y baño?", a: "Una lavable con protección antimoho o antihumedad." },
	],
	"cuanto-cuesta-pintar-un-piso": [
		{ q: "¿Cuánto cuesta pintar un piso de 90 m²?", a: "Con pintor, entre 870 y 1.150 € aproximadamente con pintura blanca, según las estimaciones de Habitissimo y Cronoshare de 2026." },
		{ q: "¿Cuánto cobra un pintor por m²?", a: "Entre 10 y 14 € por m² pintado, con mano de obra y material incluidos, según esas mismas guías." },
		{ q: "¿Cómo calculo el gasto si pinto yo?", a: "Multiplica los litros que necesitas por el precio por litro del bote que elijas, y suma los útiles (rodillos, cinta y plásticos)." },
	],
	"cuanta-pintura-para-un-bano": [
		{ q: "¿Cuánta pintura necesito para un baño pequeño?", a: "Unos 4,5 L para las paredes y 1 L para el techo a dos capas, en un baño de 2,5 × 1,8 m sin azulejos." },
		{ q: "¿Qué pintura es mejor para un baño?", a: "Una pintura antihumedad o antimoho, lavable y con acabado satinado o mate resistente." },
		{ q: "¿Pinto la parte de los azulejos?", a: "No. Descuenta la parte alicatada: solo se pinta la superficie que queda sin azulejos." },
	],
	"cuanta-pintura-para-una-cocina": [
		{ q: "¿Cuánta pintura necesito para una cocina de 3 × 3,5 m?", a: "Unos 6,5 L para las paredes y 2,5 L para el techo a dos capas, sin descontar azulejos ni muebles." },
		{ q: "¿Qué pintura va bien en una cocina?", a: "Una lavable, resistente a la grasa y al vapor." },
		{ q: "¿Qué hago antes de pintar la cocina?", a: "Limpiar con desengrasante, sobre todo cerca de la campana y los fuegos, para que la pintura agarre." },
	],
	"rendimiento-del-esmalte-por-litro": [
		{ q: "¿Cuántos m² pinta un litro de esmalte?", a: "Orientativamente entre 10 y 14 m² por mano; a dos manos, entre 5 y 7 m² por litro." },
		{ q: "¿Cuánto esmalte necesito para 10 m² a dos manos?", a: "Con 12 m²/L, unos 2 L incluyendo un 10 % de margen." },
		{ q: "¿Cuánto rinde un litro de Comex 100?", a: "Comex declara entre 8 y 9 m² por litro para su esmalte Comex 100. Para 20 m² a dos manos son unos 5,5 L con margen." },
		{ q: "¿Cuántos m² pinta un galón de esmalte?", a: "Con 12 m² por litro, un galón de 3,785 L cubre unos 45 m² a una mano o unos 22 m² a dos." },
	],
	"cuanta-pintura-para-una-puerta": [
		{ q: "¿Cuánta pintura necesito para una puerta?", a: "Unos 0,75 L de esmalte a dos manos, contando las dos caras, el marco y los cantos." },
		{ q: "¿Y para 6 puertas?", a: "Unos 4 L a dos manos, con 12 m²/L y un 10 % de margen." },
		{ q: "¿Hace falta imprimación?", a: "Si la madera es nueva, está muy desgastada o cambias a un color claro, sí; mejora el agarre y la cobertura." },
	],
	"cuanta-pintura-para-pintar-un-piso": [
		{ q: "¿Cuánta pintura necesito para un piso de 70 m²?", a: "Unos 53,5 L a dos capas en pared normal (10 m²/L): 38 L para las paredes y 15,5 L para los techos." },
		{ q: "¿Cuánta pintura para un piso de 100 m²?", a: "Unos 76 L a dos capas en pared normal: 54 L de paredes y 22 L de techos." },
		{ q: "¿Cómo estimo las paredes de un piso sin medirlas?", a: "En un piso normal, la pared pintable ronda 2,45 veces los m² útiles, ya descontadas puertas y ventanas." },
	],
};
