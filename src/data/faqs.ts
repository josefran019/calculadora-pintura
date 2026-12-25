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
		{ q: "¿Se puede pintar una pared con humedad?", a: "Solo cuando la causa está resuelta y la pared, seca. Si no, la mancha vuelve." },
		{ q: "¿Cómo sé si la mancha del techo sigue activa?", a: "Marca el borde a lápiz y míralo una semana después o tras llover. Si la mancha pasa la línea, sigue entrando agua." },
		{ q: "¿Cuánta pintura antihumedad necesito?", a: "Unos 0,75 litros por metro cuadrado a dos capas, porque rinde de 3 a 5 m² por litro." },
	],
	"cuanto-tarda-en-secar-el-yeso-antes-de-pintar": [
		{ q: "¿Cuánto hay que esperar para pintar yeso nuevo?", a: "Entre 3 días y 1 semana en un enlucido fino y hasta 4 semanas en capas gruesas. Lo importante es que esté seco por completo y de color uniforme." },
		{ q: "¿Cómo sé si el yeso está seco?", a: "Tiene un color claro y uniforme, se siente seco al tacto y, si pegas un plástico 24 a 48 horas, no se empaña ni se oscurece la zona." },
		{ q: "¿Hay que dar imprimación al yeso nuevo?", a: "Sí, un fijador o imprimación selladora: el yeso absorbe mucho y de forma desigual, y sin sellar gasta más pintura y queda con brillos distintos." },
	],
	"cuanta-imprimacion-necesito": [
		{ q: "¿Cuántos m² cubre un litro de imprimación?", a: "De 4 a 15 según el tipo: las de relleno gastan más y los fijadores, menos." },
		{ q: "¿Cuántas manos de imprimación hay que dar?", a: "Una. Si después de secar sigue absorbiendo a manchas, da otra solo en esas zonas." },
		{ q: "¿Puedo usar pintura diluida como imprimación?", a: "En yeso firme, algunos fabricantes lo aceptan con un 10–15 % de agua. Si suelta polvo, no: necesita fijador." },
	],
	"clases-de-pintura-une-en-13300": [
		{ q: "¿Qué clase de frote húmedo es mejor?", a: "La clase 1: pierde menos de 5 µm de película tras 200 ciclos de frote. La clase 5 es la peor y solo se ensaya con 40 ciclos." },
		{ q: "¿Qué significa clase 2 de poder cubriente?", a: "Que la pintura tiene una relación de contraste de entre el 98 % y el 99,5 % con el rendimiento indicado por el fabricante, por ejemplo 7 m²/L." },
		{ q: "¿Qué rendimiento uso en la calculadora si la etiqueta trae clase y m²/L?", a: "El rendimiento que declara el fabricante junto a la clase, porque es con el que consigue esa cubrición." },
	],
	"cuanta-pintura-para-una-habitacion": [
		{ q: "¿Cuánta pintura necesito para una habitación de 12 m²?", a: "Unos 7,5 litros para las paredes y 3 para el techo, a dos manos y con 10 m² por litro." },
		{ q: "¿Cuánta pintura lleva un salón de 20 m²?", a: "9,5 litros para las paredes y 4,5 para el techo en un salón de 5 × 4 m con una puerta y una ventana." },
		{ q: "¿Y si solo pinto una pared?", a: "Una pared de 4 × 2,5 m sin huecos necesita 2,5 litros a dos manos." },
	],
	"cuanta-pintura-para-gotele": [
		{ q: "¿Cuánta pintura necesito para 50 m² de gotelé?", a: "16 litros a dos manos si la gota es fina y ya está pintada, y 22 si es gruesa." },
		{ q: "¿Qué rodillo se usa para pintar gotelé?", a: "Uno de lana o fibra larga, de hasta 26 mm. El de pared lisa, de unos 10 mm, no llega al fondo." },
		{ q: "¿Cómo sé si mi gotelé es de temple?", a: "Frótalo con un dedo mojado. Si se queda del color de la pared, es temple y hay que fijarlo o quitarlo antes de pintar." },
	],
	"cuantas-manos-de-pintura-dar": [
		{ q: "¿Basta con una mano de pintura?", a: "Sí, si repites el mismo color sobre una pared limpia y en buen estado. En los demás casos cuenta con dos." },
		{ q: "¿Cuántas manos hacen falta para tapar un color oscuro?", a: "Tres de pintura, o una de imprimación cubriente y dos de pintura. En litros gastan casi lo mismo." },
		{ q: "¿Cuánto espero entre mano y mano?", a: "De 3 a 12 horas en la mayoría de pinturas plásticas, según la ficha. Míralo en tu bote." },
	],
	"cuanta-pintura-para-un-techo": [
		{ q: "¿Cuánta pintura necesito para un techo de 20 m²?", a: "4,5 litros a dos manos con una pintura de 10 m² por litro." },
		{ q: "¿Se pinta antes el techo o las paredes?", a: "El techo. Las salpicaduras se tapan después al pintar las paredes." },
		{ q: "¿Por qué se marca el techo?", a: "Porque el rodillo pasa sobre una franja que ya ha empezado a secar. Trabaja por franjas de un metro y no pares a mitad." },
	],
	"cuantos-metros-pinta-un-bote-de-pintura": [
		{ q: "¿Cuántos m² pinta un bote de 15 litros?", a: "Unos 68 m² a dos manos, o 136 a una, con una pintura de 10 m² por litro y contando la merma." },
		{ q: "¿Cuántos m² se pintan con 4 litros?", a: "18 m² a dos manos: una pared grande o el techo de un dormitorio." },
		{ q: "¿Y en gotelé?", a: "Con 7 m² por litro, un bote de 15 L da para 47 m² a dos manos." },
	],
	"cuanta-pintura-para-una-fachada": [
		{ q: "¿Cuánto rinde un litro de pintura en una fachada?", a: "Entre 5 y 11 m² por mano según la ficha del fabricante. En muro rugoso, usa 5." },
		{ q: "¿Cuánta pintura necesito para una fachada de 8 × 6 m?", a: "13,5 litros a dos manos, descontando 6 m² de puertas y ventanas y con 7 m² por litro." },
		{ q: "¿Se puede pintar una fachada al sol?", a: "Mejor no. Los fabricantes desaconsejan pintar a pleno sol: la pintura seca demasiado rápido." },
	],
	"cuanto-tarda-en-secar-la-pintura": [
		{ q: "¿Cuánto tarda en secar la pintura plástica?", a: "Al tacto, entre 20 minutos y una hora en la mayoría. Para dar otra mano, de 3 a 12 horas según la marca." },
		{ q: "¿Cuándo puedo limpiar la pared recién pintada?", a: "A partir de los 24–30 días, que es el plazo que dan los fabricantes que lo publican." },
		{ q: "¿Se puede pintar con lluvia o humedad?", a: "En interior sí, pero tarda más. Titan pide menos del 80 % de humedad y entre 10 y 30 °C." },
	],
	"pintura-para-cocina-y-bano": [
		{ q: "¿Qué pintura se usa en un baño o una cocina?", a: "Una con conservante antimoho y clase 1 o 2 de frote húmedo, para poder limpiarla." },
		{ q: "¿Cuánta pintura necesito para un baño?", a: "4,5 litros a dos manos en un baño de 2,5 × 1,8 m sin azulejos, y 1 litro si están alicatados hasta 2 m." },
		{ q: "¿Antimoho y antihumedad son lo mismo?", a: "No. La antimoho es una pintura normal con conservante; la antihumedad es un aislante para manchas que rinde solo de 3 a 5 m² por litro." },
	],
	"cuantos-litros-trae-un-galon-de-pintura": [
		{ q: "¿Cuántos litros tiene un galón de pintura?", a: "Un galón estadounidense son 3,785 litros y uno británico, 4,546 litros." },
		{ q: "¿Cuántos m² pinta un galón?", a: "Con un rendimiento de 10 m²/L, unos 38 m² a una capa o unos 19 m² a dos capas." },
		{ q: "¿Cómo paso de galones a litros?", a: "Multiplica los galones por 3,785. Para pasar de litros a galones, divide entre 3,785." },
	],
	"cuantos-litros-de-pintura-necesito": [
		{ q: "¿Cuántos litros de pintura necesito por metro cuadrado?", a: "0,22 litros a dos manos en pared normal, 0,18 en lisa ya pintada y 0,31 en gotelé." },
		{ q: "¿Cuántos litros necesito para 50 m²?", a: "11 litros a dos manos en pared normal y 16 en gotelé." },
		{ q: "¿Hay que añadir margen?", a: "Sí, un 10 % para el rodillo, la bandeja y los retoques. Las tablas de esta web ya lo llevan." },
	],
	"rendimiento-de-la-pintura-plastica-por-litro": [
		{ q: "¿Cuántos m² rinde un litro de pintura plástica?", a: "Entre 7 y 14 m² por mano sobre pared lisa, según la marca." },
		{ q: "¿Dónde veo el rendimiento exacto de mi pintura?", a: "En la etiqueta del bote o en la ficha técnica de la web del fabricante." },
		{ q: "¿El rendimiento es por mano?", a: "Casi siempre. Alguna ficha lo da ya a dos manos, así que léela bien." },
	],
	"pintura-plastica-acrilica-y-vinilica-diferencias": [
		{ q: "¿La pintura plástica es acrílica o vinílica?", a: "Puede ser las dos cosas. Plástica es la familia y el tipo de resina lo dice la ficha técnica." },
		{ q: "¿Cuál es mejor para exterior?", a: "La acrílica. Las fichas de fachada que comparo llevan resina acrílica." },
		{ q: "¿La vinílica se puede lavar?", a: "Depende de su clase de frote húmedo, no de la resina. Titan Una Capa es vinílica y tiene clase 2." },
	],
	"cuanto-cuesta-pintar-un-piso": [
		{ q: "¿Cuánto cuesta pintar un piso de 90 m²?", a: "Entre 900 y 1.150 € con pintor, según Habitissimo (septiembre de 2026)." },
		{ q: "¿Cuánto cobra un pintor por m²?", a: "De 10 a 12 € por m² de vivienda en blanco y hasta 15 € en color, según la misma guía." },
		{ q: "¿Cuánto cuesta quitar el gotelé?", a: "Entre 5 y 10 € por m², sin contar la pintura de después." },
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
		{ q: "¿Cuánta pintura necesito para un piso de 70 m²?", a: "53,5 litros a dos manos: 38 para paredes y 15,5 para techos." },
		{ q: "¿Y para uno de 100 m²?", a: "76 litros: 54 para paredes y 22 para techos." },
		{ q: "¿Uso metros útiles o construidos?", a: "Útiles. Los construidos cuentan los muros y te harían comprar de más." },
	],
};
