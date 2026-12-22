// Reglas de cálculo comunes a toda la web.
export const MARGEN = 1.1;
export const M2_PUERTA = 1.6; // 0,8 x 2 m
export const M2_VENTANA = 1.44; // 1,2 x 1,2 m

export function litros(m2: number, rend: number, capas: number, paso = 0.5): number {
	const l = Number(((m2 / rend) * capas * MARGEN).toFixed(6));
	return Math.ceil(l / paso) * paso;
}

export const fmt = (n: number, dec = 2) => String(Number(n.toFixed(dec))).replace(".", ",");

// Tamaños de envase habituales por país.
export const ENVASES: Record<string, { nombre: string; tam: number[]; etiqueta?: (t: number) => string }> = {
	es: { nombre: "España (0,75 · 4 · 15 L)", tam: [0.75, 4, 15] },
	mx: { nombre: "México (1 · 4 · 19 L)", tam: [1, 4, 19] },
	ar: { nombre: "Argentina (1 · 4 · 10 · 20 L)", tam: [1, 4, 10, 20] },
	gal: {
		nombre: "Galones (¼ · 1 · 5 gal)",
		tam: [0.946, 3.785, 18.927],
		etiqueta: (t) => (t < 1 ? "¼ gal" : t < 5 ? "1 gal" : "5 gal"),
	},
};

// Combinación de botes con menor coste aproximado: un bote grande cuesta menos por litro.
export function botes(necesarios: number, envase = "es") {
	const e = ENVASES[envase] ?? ENVASES.es;
	const tam = [...e.tam].sort((a, b) => b - a);
	let mejor: { coste: number; cuenta: number[] } | null = null;
	const probar = (i: number, resto: number, cuenta: number[], coste: number) => {
		if (resto <= 0.01) {
			const c = [...cuenta, ...Array(tam.length - cuenta.length).fill(0)];
			if (!mejor || coste < mejor.coste - 1e-9) mejor = { coste, cuenta: c };
			return;
		}
		if (i === tam.length) return;
		const max = Math.ceil(resto / tam[i] - 0.003);
		for (let n = Math.max(0, max - 2); n <= max; n++) {
			probar(i + 1, resto - n * tam[i], [...cuenta, n], coste + n * Math.pow(tam[i], 0.8));
		}
		if (max > 2) probar(i + 1, resto, [...cuenta, 0], coste);
	};
	if (!(necesarios > 0)) return { texto: "", total: 0 };
	probar(0, necesarios, [], 0);
	const cuenta = (mejor as unknown as { cuenta: number[] }).cuenta;
	const et = e.etiqueta ?? ((t: number) => `${fmt(t)} L`);
	const partes = cuenta.map((n, i) => (n ? `${n} de ${et(tam[i])}` : "")).filter(Boolean);
	return { texto: partes.join(" + "), total: cuenta.reduce((s, n, i) => s + n * tam[i], 0) };
}
