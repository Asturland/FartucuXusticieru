export type Seccion = 'Fruta y verdura' | 'Carne' | 'Pescado' | 'Huevos y lácteos' | 'Charcutería' | 'Congelados' | 'Despensa'

export interface Ingrediente {
  nombre: string
  unidad: 'g' | 'ml' | 'ud'
  seccion: Seccion
  /** kcal, proteína, hidratos y grasa por 100 g/ml (o por unidad si unidad = 'ud'). Valores medios aproximados. */
  n: [kcal: number, prot: number, hc: number, grasa: number]
}

const V = 'Fruta y verdura', C = 'Carne', P = 'Pescado', H = 'Huevos y lácteos', E = 'Charcutería', Z = 'Congelados', D = 'Despensa'

export const INGREDIENTES: Record<string, Ingrediente> = {
  pollo_pechuga: { nombre: 'Pechuga de pollo', unidad: 'g', seccion: C, n: [110, 23, 0, 1.5] },
  pollo_muslos: { nombre: 'Jamoncitos de pollo', unidad: 'g', seccion: C, n: [130, 14, 0, 8] },
  pollo_cuartos: { nombre: 'Cuartos de pollo', unidad: 'g', seccion: C, n: [140, 14, 0, 9] },
  pavo_pechuga: { nombre: 'Pechuga de pavo', unidad: 'g', seccion: C, n: [105, 24, 0, 1] },
  cerdo_lomo: { nombre: 'Lomo de cerdo', unidad: 'g', seccion: C, n: [150, 21, 0, 7] },
  cerdo_guisar: { nombre: 'Cerdo para guisar', unidad: 'g', seccion: C, n: [190, 18, 0, 13] },
  ternera_guisar: { nombre: 'Ternera para guisar', unidad: 'g', seccion: C, n: [135, 21, 0, 5.5] },
  carne_picada: { nombre: 'Carne picada', unidad: 'g', seccion: C, n: [230, 17, 0, 18] },
  merluza: { nombre: 'Filetes de merluza', unidad: 'g', seccion: Z, n: [70, 16, 0, 0.8] },
  panga: { nombre: 'Filete de panga', unidad: 'g', seccion: Z, n: [80, 15, 0, 2.5] },
  salmon: { nombre: 'Salmón', unidad: 'g', seccion: P, n: [190, 20, 0, 12] },
  bacalao: { nombre: 'Bacalao fresco', unidad: 'g', seccion: P, n: [75, 17, 0, 0.5] },
  sardinas: { nombre: 'Sardinas', unidad: 'g', seccion: P, n: [140, 18, 0, 7.5] },
  atun: { nombre: 'Atún al natural (lata)', unidad: 'g', seccion: D, n: [110, 25, 0, 1] },
  huevos: { nombre: 'Huevos', unidad: 'ud', seccion: H, n: [78, 6.3, 0.6, 5.3] },
  compango: { nombre: 'Compango asturiano', unidad: 'g', seccion: E, n: [380, 20, 2, 33] },
  chorizo: { nombre: 'Chorizo asturiano', unidad: 'g', seccion: E, n: [450, 23, 2, 39] },
  cebolla: { nombre: 'Cebolla', unidad: 'g', seccion: V, n: [35, 1.2, 7, 0.2] },
  ajo: { nombre: 'Ajo', unidad: 'g', seccion: V, n: [120, 5, 24, 0.3] },
  lechuga: { nombre: 'Lechuga', unidad: 'g', seccion: V, n: [15, 1.4, 2, 0.2] },
  patata: { nombre: 'Patata', unidad: 'g', seccion: V, n: [80, 2, 17, 0.1] },
  pimiento_rojo: { nombre: 'Pimiento rojo', unidad: 'g', seccion: V, n: [30, 1, 6, 0.3] },
  pimiento_verde: { nombre: 'Pimiento verde', unidad: 'g', seccion: V, n: [20, 0.9, 4, 0.2] },
  tomate: { nombre: 'Tomate', unidad: 'g', seccion: V, n: [20, 0.9, 3.5, 0.2] },
  calabacin: { nombre: 'Calabacín', unidad: 'g', seccion: V, n: [17, 1.2, 3, 0.3] },
  zanahoria: { nombre: 'Zanahoria', unidad: 'g', seccion: V, n: [40, 0.9, 9, 0.2] },
  berenjena: { nombre: 'Berenjena', unidad: 'g', seccion: V, n: [25, 1, 5, 0.2] },
  calabaza: { nombre: 'Calabaza', unidad: 'g', seccion: V, n: [26, 1, 6, 0.1] },
  puerro: { nombre: 'Puerro', unidad: 'g', seccion: V, n: [30, 1.5, 6, 0.3] },
  brocoli: { nombre: 'Brócoli', unidad: 'g', seccion: V, n: [34, 2.8, 4, 0.4] },
  coliflor: { nombre: 'Coliflor', unidad: 'g', seccion: V, n: [25, 2, 4, 0.3] },
  champinones: { nombre: 'Champiñones', unidad: 'g', seccion: V, n: [22, 3, 2, 0.3] },
  espinacas: { nombre: 'Espinacas', unidad: 'g', seccion: Z, n: [23, 2.9, 1.5, 0.4] },
  guisantes: { nombre: 'Guisantes', unidad: 'g', seccion: Z, n: [80, 5.4, 12, 0.4] },
  judias_verdes: { nombre: 'Judías verdes', unidad: 'g', seccion: Z, n: [31, 1.8, 5, 0.2] },
  aove: { nombre: 'Aceite de oliva virgen extra', unidad: 'ml', seccion: D, n: [820, 0, 0, 92] },
  arroz_redondo: { nombre: 'Arroz redondo', unidad: 'g', seccion: D, n: [350, 7, 78, 0.6] },
  arroz_largo: { nombre: 'Arroz largo', unidad: 'g', seccion: D, n: [350, 7, 78, 0.6] },
  alubia_blanca: { nombre: 'Alubia blanca seca', unidad: 'g', seccion: D, n: [300, 22, 45, 1.5] },
  alubias_cocidas: { nombre: 'Alubias cocidas', unidad: 'g', seccion: D, n: [90, 6.5, 13, 0.5] },
  garbanzos_cocidos: { nombre: 'Garbanzos cocidos', unidad: 'g', seccion: D, n: [115, 7, 15, 2.5] },
  lentejas: { nombre: 'Lenteja pardina', unidad: 'g', seccion: D, n: [320, 24, 50, 1.5] },
  lentejas_cocidas: { nombre: 'Lentejas cocidas', unidad: 'g', seccion: D, n: [95, 7, 13, 0.5] },
  macarrones: { nombre: 'Macarrones', unidad: 'g', seccion: D, n: [355, 12, 72, 1.5] },
  espagueti: { nombre: 'Espagueti', unidad: 'g', seccion: D, n: [355, 12, 72, 1.5] },
  fideo: { nombre: 'Fideo', unidad: 'g', seccion: D, n: [355, 12, 72, 1.5] },
  tomate_triturado: { nombre: 'Tomate triturado', unidad: 'g', seccion: D, n: [30, 1.3, 5, 0.2] },
  queso_rallado: { nombre: 'Queso rallado', unidad: 'g', seccion: H, n: [380, 28, 0, 29] },
  tortillas_trigo: { nombre: 'Tortillas de trigo', unidad: 'g', seccion: D, n: [300, 8, 50, 7] },
  caldo_pollo: { nombre: 'Caldo de pollo', unidad: 'ml', seccion: D, n: [5, 0.5, 0.3, 0.2] },
  caldo_pescado: { nombre: 'Caldo de pescado', unidad: 'ml', seccion: D, n: [5, 0.6, 0.2, 0.2] },
  leche: { nombre: 'Leche semidesnatada', unidad: 'ml', seccion: H, n: [46, 3.2, 4.7, 1.6] },
}
