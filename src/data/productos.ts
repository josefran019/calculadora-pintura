// Datos leídos en la ficha técnica o la página de producto de cada fabricante. Consultado el 25 de diciembre de 2026.
// rend: m² por litro y mano · tacto / repintado: a 20-23 °C y, cuando la ficha lo indica, 60 % de humedad.
export type Producto = { uso: "pared" | "techo" | "humedad" | "fachada" | "fondo"; nombre: string; rend?: string; tacto?: string; repintado?: string; horas?: number; nota?: string; url: string };
export const productos: Producto[] = [
	{ uso: "techo", nombre: "Bruguer Techos Mate", rend: "10–14", tacto: "30 min", repintado: "3 h", horas: 3, url: "https://msp.images.akzonobel.com/prd/dh/eesbru/documents/j498_pinturas_techos_es_2023.pdf" },
	{ uso: "techo", nombre: "Pintura Mate para Techos (Bricor)", rend: "12–14", tacto: "1 h", repintado: "3–4 h", horas: 3.5, url: "https://www.elcorteingles.es/bricor/A52840878-pintura-mate-para-techos-25-l/" },
	{ uso: "humedad", nombre: "Montó plástica con conservante antimoho", rend: "10–12", tacto: "1 h", repintado: "3–4 h", horas: 3.6, nota: "Frote: clase 3", url: "https://sgfm.elcorteingles.es/SGFM/dctm/MEDIA03/202401/12/00147401000196____9_.pdf" },
	{ uso: "pared", nombre: "Plástica mate Basic (Bricor)", rend: "7–9", tacto: "1 h", repintado: "4 h", horas: 4, url: "https://www.elcorteingles.es/bricor/A22403509-pintura-plastica-mate-interiores-basic/" },
	{ uso: "pared", nombre: "Titan Una Capa", rend: "9–11", tacto: "20–60 min", repintado: "6–8 h", horas: 7, url: "https://sgfm.elcorteingles.es/SGFM/dctm/MEDIA03/201911/08/00147401101077____4_.pdf" },
	{ uso: "pared", nombre: "Titanlux Cobertura Total", rend: "8–10", tacto: "30–60 min", repintado: "8 h", horas: 8, url: "https://sgfm.elcorteingles.es/SGFM/dctm/MEDIA03/202406/27/00147401101754____8_.pdf" },
	{ uso: "humedad", nombre: "Revetón Antimoho", rend: "8–12", tacto: "1–2 h", repintado: "12 h", horas: 12, nota: "Con conservante antimoho", url: "https://cdn.shopify.com/s/files/1/0578/2297/0011/files/Ficha_Tecnica_Pintura_Antimoho_Reveton.pdf" },
	{ uso: "humedad", nombre: "Cofan Hidrófuga baños y cocinas", rend: "7–10", nota: "Frote: clase 1", url: "https://www.cofan.es/images/content/FichasTecnicas/ftpFichaTecnica3521.pdf" },
	{ uso: "humedad", nombre: "Bruguer Antihumedad", rend: "3–5", tacto: "2 h", repintado: "24 h", horas: 24, nota: "Aislante, al disolvente", url: "https://msp.images.akzonobel.com/prd/dh/eesbru/documents/6749_pintura_antihumedad_es_2023.pdf" },
	{ uso: "fachada", nombre: "Titan F5 Revestimiento Fachadas", rend: "5–7", tacto: "30–60 min", repintado: "12–24 h", horas: 18, url: "https://shop.serviciospalau.es/wp-content/uploads/2024/06/ft_titan_orion_f5_pintura.pdf" },
	{ uso: "fachada", nombre: "Titan F4 Pintura acrílica", rend: "6–8", tacto: "30–60 min", repintado: "6–8 h", horas: 7, url: "https://www.optimusferreteria.com/resources/documents/9707071_FC.pdf" },
	{ uso: "fachada", nombre: "Hargum Fachadas", rend: "8", tacto: "6–8 h", repintado: "12–18 h", horas: 15, nota: "La ficha dice 4 m²/L a dos manos", url: "https://media.adeo.com/media/5221586/media.pdf" },
	{ uso: "fachada", nombre: "Bruguer Exterior Protect Revestimiento Liso", rend: "8–10", tacto: "30 min", repintado: "3 h", horas: 3.2, url: "https://msp.images.akzonobel.com/prd/dh/eesbru/documents/s811_exterior_protect_reves_liso_es_2023.pdf" },
	{ uso: "fachada", nombre: "Montó Fachadas Siempre Limpias", rend: "9–11", url: "https://sgfm.elcorteingles.es/SGFM/dctm/MEDIA03/202312/01/00147401200499____2_.pdf" },
	{ uso: "fondo", nombre: "Cofan Selladora al agua", rend: "4–6", tacto: "1 h", repintado: "3–4 h", horas: 3.7, nota: "Rellena y se lija", url: "https://www.cofan.es/images/content/FichasTecnicas/ftpFichaTecnica3508.pdf" },
	{ uso: "fondo", nombre: "CIN Profix", rend: "6–8", tacto: "2 h", repintado: "6 h", horas: 6, nota: "Sella y aglutina paredes y fachadas", url: "https://idoctec.cin.com/Home/Document/20690-DEC-BVA-BT-ES" },
	{ uso: "fondo", nombre: "Bruguer Imprimación para Fachadas", rend: "8–10", tacto: "1 h", repintado: "24 h", horas: 24.1, nota: "Exterior", url: "https://www.optimusferreteria.com/resources/documents/9704756_FC.pdf" },
	{ uso: "fondo", nombre: "Tollens Imprimación selladora al agua", rend: "10–12", tacto: "2–3 h", repintado: "6 h", horas: 6.1, nota: "24 h si encima va esmalte sintético", url: "https://cdn.shopify.com/s/files/1/0556/1017/9908/files/8102_IMPRIMACION_SELLADORA_AL_AGUA_Depnturas_Tollens.pdf" },
	{ uso: "fondo", nombre: "Isaval Isacrílico (fijador)", rend: "10–15", tacto: "20–30 min", repintado: "2 h", horas: 2, nota: "En yeso o escayola", url: "https://www.isaval.es/wp-content/uploads/fichas-tecnicas/1131_es.pdf" },
];
