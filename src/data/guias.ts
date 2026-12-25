export type Guia = { slug: string; titulo: string; corto: string; tipo: "Cálculo" | "Por estancia" | "Consejos"; grupo?: string; pub?: string; mod?: string };
export const guias: Guia[] = [
	{ slug: "cuanto-rinde-una-cubeta-de-pintura-de-19-litros", titulo: "¿Cuánto rinde una cubeta de pintura de 19 litros?", corto: "Cubeta de 19 litros (México)", tipo: "Cálculo", grupo: "Cálculo y rendimiento", pub: "2026-12-23", mod: "2026-12-23" },
	{ slug: "cuanto-barniz-necesito", titulo: "¿Cuánto barniz necesito para una puerta o mueble?", corto: "Cuánto barniz", tipo: "Cálculo", grupo: "Madera, puertas y fachada", pub: "2026-12-22", mod: "2026-12-22" },
	{ slug: "pintura-mate-satinada-o-brillante", titulo: "Pintura mate, satinada o brillante: ¿cuál elegir?", corto: "Mate, satinada o brillante", tipo: "Consejos", grupo: "Elegir pintura", pub: "2026-12-15", mod: "2026-12-25" },
	{ slug: "pintar-una-pared-con-humedad-o-moho", titulo: "¿Se puede pintar una pared o un techo con humedad?", corto: "Paredes y techos con humedad", tipo: "Consejos", grupo: "Preparar y pintar", pub: "2026-12-14", mod: "2026-12-25" },
	{ slug: "cuanto-tarda-en-secar-el-yeso-antes-de-pintar", titulo: "¿Cuánto tarda en secar el yeso antes de pintar?", corto: "Secado del yeso", tipo: "Consejos" , grupo: "Preparar y pintar", pub: "2026-12-08", mod: "2026-12-08" },
	{ slug: "cuanta-imprimacion-necesito", titulo: "¿Cuánta imprimación necesito para pintar?", corto: "Cuánta imprimación", tipo: "Cálculo" , grupo: "Cálculo y rendimiento", pub: "2026-12-02", mod: "2026-12-25" },
	{ slug: "clases-de-pintura-une-en-13300", titulo: "Clases de pintura UNE-EN 13300: cómo leer la etiqueta", corto: "Clases UNE-EN 13300", tipo: "Consejos" , grupo: "Elegir pintura", pub: "2026-12-02", mod: "2026-12-02" },
	{ slug: "cuantos-metros-pinta-un-bote-de-pintura", titulo: "¿Cuántos m² pinta un bote de pintura?", corto: "Cuántos m² pinta un bote", tipo: "Cálculo" , grupo: "Cálculo y rendimiento", mod: "2026-12-25" },
	{ slug: "cuanta-pintura-para-una-habitacion", titulo: "¿Cuánta pintura para una habitación, salón o pasillo?", corto: "Habitación, salón y pasillo", tipo: "Por estancia" , grupo: "Por estancia", mod: "2026-12-25" },
	{ slug: "cuanta-pintura-para-un-techo", titulo: "¿Cuánta pintura para el techo y cómo no dejar marcas?", corto: "El techo, sin marcas", tipo: "Por estancia" , grupo: "Por estancia", mod: "2026-12-25" },
	{ slug: "cuanta-pintura-para-una-fachada", titulo: "¿Cuánta pintura para una fachada?", corto: "Una fachada", tipo: "Por estancia" , grupo: "Madera, puertas y fachada", mod: "2026-12-25" },
	{ slug: "pintura-para-cocina-y-bano", titulo: "Pintura para cocina y baño", corto: "Cocina y baño", tipo: "Por estancia" , grupo: "Por estancia", mod: "2026-12-25" },
	{ slug: "cuanta-pintura-para-gotele", titulo: "¿Cuánta pintura para gotelé?", corto: "Gotelé", tipo: "Consejos" , grupo: "Por estancia", mod: "2026-12-25" },
	{ slug: "cuantas-manos-de-pintura-dar", titulo: "¿Cuántas manos dar y cómo tapar un color oscuro?", corto: "Manos y color oscuro", tipo: "Consejos" , grupo: "Preparar y pintar", mod: "2026-12-25" },
	{ slug: "cuanto-tarda-en-secar-la-pintura", titulo: "¿Cuánto tarda en secar la pintura?", corto: "Tiempo de secado", tipo: "Consejos" , grupo: "Preparar y pintar", mod: "2026-12-25" },
	{ slug: "cuantos-litros-trae-un-galon-de-pintura", titulo: "¿Cuántos litros trae un galón de pintura?", corto: "Litros en un galón", tipo: "Cálculo", grupo: "Cálculo y rendimiento", mod: "2026-12-25" },
	{ slug: "cuantos-litros-de-pintura-necesito", titulo: "¿Cuántos litros de pintura necesito?", corto: "Cuántos litros necesito", tipo: "Cálculo", grupo: "Cálculo y rendimiento", mod: "2026-12-25" },
	{ slug: "rendimiento-de-la-pintura-plastica-por-litro", titulo: "¿Qué rendimiento tiene la pintura plástica por litro?", corto: "Rendimiento por litro", tipo: "Cálculo", grupo: "Cálculo y rendimiento", mod: "2026-12-25" },
	{ slug: "pintura-plastica-acrilica-y-vinilica-diferencias", titulo: "¿Qué diferencia hay entre pintura plástica, acrílica y vinílica?", corto: "Plástica, acrílica, vinílica", tipo: "Consejos", grupo: "Elegir pintura", mod: "2026-12-25" },
	{ slug: "cuanto-cuesta-pintar-un-piso", titulo: "¿Cuánto cuesta pintar un piso?", corto: "Cuánto cuesta pintar un piso", tipo: "Cálculo", grupo: "Cálculo y rendimiento", mod: "2026-12-25" },
	{ slug: "rendimiento-del-esmalte-por-litro", titulo: "¿Qué rendimiento tiene el esmalte por litro?", corto: "Rendimiento del esmalte", tipo: "Cálculo", grupo: "Cálculo y rendimiento", mod: "2026-12-22" },
	{ slug: "cuanta-pintura-para-una-puerta", titulo: "¿Cuánta pintura necesito para una puerta?", corto: "Una puerta", tipo: "Por estancia", grupo: "Madera, puertas y fachada", mod: "2026-12-25" },
	{ slug: "cuanta-pintura-para-pintar-un-piso", titulo: "¿Cuánta pintura necesito para pintar un piso?", corto: "Pintar un piso entero", tipo: "Por estancia", grupo: "Por estancia", mod: "2026-12-25" },
];

export const grupos = ["Cálculo y rendimiento", "Por estancia", "Preparar y pintar", "Elegir pintura", "Madera, puertas y fachada"];
