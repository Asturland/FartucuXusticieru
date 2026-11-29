export type Momento = 'comida' | 'cena'
export type Grupo = 'legumbre' | 'pescado' | 'carne' | 'carne_roja' | 'huevo' | 'verdura' | 'pasta_arroz'

export interface Receta {
  id: string
  nombre: string
  momentos: Momento[]
  grupo: Grupo
  minutos: number
  /** [ingrediente, cantidad por persona] */
  ing: [string, number][]
  pasos: string[]
}

// La despensa básica (sal, pimienta, pimentón, laurel, orégano, comino, vinagre) se da por supuesta.
export const RECETAS: Receta[] = [
  // ---------- Comidas ----------
  {
    id: 'lentejas-verduras', nombre: 'Lentejas estofadas con verduras', momentos: ['comida'], grupo: 'legumbre', minutos: 50,
    ing: [['lentejas', 80], ['zanahoria', 50], ['patata', 80], ['cebolla', 40], ['pimiento_verde', 30], ['ajo', 4], ['chorizo', 20], ['aove', 10]],
    pasos: ['Sofríe cebolla, pimiento y ajo picados en el aceite.', 'Añade la zanahoria y el chorizo en rodajas, y una cucharadita de pimentón.', 'Incorpora las lentejas lavadas y cubre con agua (3 veces su volumen). Cuece 25 min.', 'Añade la patata cascada y cuece 15 min más. Sala al final.'],
  },
  {
    id: 'fabada', nombre: 'Fabada asturiana', momentos: ['comida'], grupo: 'legumbre', minutos: 180,
    ing: [['alubia_blanca', 90], ['compango', 75], ['cebolla', 30], ['ajo', 3], ['aove', 5]],
    pasos: ['La noche antes, pon las alubias a remojo.', 'Ponlas en una olla con el compango, la cebolla, el ajo y el aceite; cubre con agua fría.', 'Cuece a fuego muy suave unas 2,5 h, "asustando" con agua fría 2-3 veces y sin remover (mueve la olla).', 'Deja reposar 15 min antes de servir.'],
  },
  {
    id: 'garbanzos-espinacas', nombre: 'Garbanzos con espinacas y huevo', momentos: ['comida', 'cena'], grupo: 'legumbre', minutos: 25,
    ing: [['garbanzos_cocidos', 130], ['espinacas', 120], ['cebolla', 40], ['ajo', 4], ['tomate_triturado', 40], ['huevos', 1], ['aove', 10]],
    pasos: ['Cuece los huevos 10 min y pélalos.', 'Sofríe cebolla y ajo; añade pimentón, comino y el tomate.', 'Añade las espinacas y deja que se hagan 5 min.', 'Incorpora los garbanzos escurridos y un poco de agua; 5 min más. Sirve con el huevo troceado.'],
  },
  {
    id: 'potaje-alubias', nombre: 'Potaje de alubias con calabaza', momentos: ['comida'], grupo: 'legumbre', minutos: 35,
    ing: [['alubias_cocidas', 200], ['calabaza', 100], ['puerro', 50], ['zanahoria', 50], ['patata', 60], ['aove', 10]],
    pasos: ['Sofríe el puerro en el aceite.', 'Añade calabaza, zanahoria y patata en dados, pimentón y agua hasta cubrir. Cuece 20 min.', 'Añade las alubias escurridas y cuece 5 min más.'],
  },
  {
    id: 'arroz-pollo', nombre: 'Arroz con pollo y verduras', momentos: ['comida'], grupo: 'pasta_arroz', minutos: 45,
    ing: [['arroz_redondo', 80], ['pollo_muslos', 150], ['pimiento_rojo', 40], ['judias_verdes', 50], ['tomate_triturado', 40], ['ajo', 4], ['caldo_pollo', 250], ['aove', 10]],
    pasos: ['Dora el pollo salpimentado en el aceite y resérvalo.', 'Sofríe pimiento, judías y ajo; añade tomate y pimentón.', 'Añade el arroz, rehoga 1 min, vuelve el pollo y vierte el caldo caliente.', 'Cuece 18 min y deja reposar 5 min.'],
  },
  {
    id: 'macarrones-carne', nombre: 'Macarrones con tomate y carne', momentos: ['comida'], grupo: 'pasta_arroz', minutos: 30,
    ing: [['macarrones', 90], ['carne_picada', 90], ['tomate_triturado', 100], ['cebolla', 40], ['queso_rallado', 15], ['aove', 10]],
    pasos: ['Cuece la pasta según el paquete.', 'Sofríe la cebolla, añade la carne y dórala.', 'Añade el tomate y orégano; cocina 10 min.', 'Mezcla con la pasta y cubre con queso.'],
  },
  {
    id: 'espagueti-atun', nombre: 'Espaguetis con atún y tomate', momentos: ['comida', 'cena'], grupo: 'pasta_arroz', minutos: 20,
    ing: [['espagueti', 90], ['atun', 60], ['tomate_triturado', 100], ['cebolla', 30], ['ajo', 3], ['aove', 10]],
    pasos: ['Cuece la pasta.', 'Sofríe cebolla y ajo, añade el tomate y cocina 8 min.', 'Añade el atún escurrido y mezcla con la pasta.'],
  },
  {
    id: 'pollo-horno', nombre: 'Pollo al horno con patatas y pimientos', momentos: ['comida'], grupo: 'carne', minutos: 60,
    ing: [['pollo_cuartos', 300], ['patata', 200], ['pimiento_rojo', 60], ['cebolla', 50], ['ajo', 5], ['aove', 15]],
    pasos: ['Precalienta el horno a 200 °C.', 'Corta patata, pimiento y cebolla; ponlos en la bandeja con aceite y sal.', 'Coloca encima el pollo salpimentado con ajo picado.', 'Hornea 50 min, dando la vuelta al pollo a mitad.'],
  },
  {
    id: 'lomo-pimientos', nombre: 'Lomo con pimientos y arroz blanco', momentos: ['comida'], grupo: 'carne', minutos: 30,
    ing: [['cerdo_lomo', 150], ['pimiento_verde', 60], ['pimiento_rojo', 60], ['arroz_largo', 60], ['ajo', 3], ['aove', 10]],
    pasos: ['Cuece el arroz 18 min en agua con sal.', 'Fríe los pimientos en tiras a fuego medio 15 min.', 'Haz el lomo a la plancha con ajo y sal.', 'Sirve todo junto.'],
  },
  {
    id: 'guiso-ternera', nombre: 'Guiso de ternera con patatas', momentos: ['comida'], grupo: 'carne_roja', minutos: 90,
    ing: [['ternera_guisar', 130], ['patata', 200], ['zanahoria', 60], ['guisantes', 50], ['cebolla', 50], ['tomate_triturado', 50], ['aove', 10]],
    pasos: ['Dora la carne en dados y resérvala.', 'Sofríe cebolla y zanahoria; añade el tomate.', 'Vuelve la carne, cubre con agua y cuece 60 min a fuego suave.', 'Añade patata y guisantes y cuece 20 min más.'],
  },
  {
    id: 'cerdo-guisado', nombre: 'Carne de cerdo guisada con verduras', momentos: ['comida'], grupo: 'carne', minutos: 70,
    ing: [['cerdo_guisar', 130], ['patata', 150], ['zanahoria', 50], ['pimiento_verde', 40], ['cebolla', 50], ['tomate_triturado', 50], ['aove', 10]],
    pasos: ['Dora la carne y resérvala.', 'Sofríe cebolla, pimiento y zanahoria; añade el tomate y laurel.', 'Vuelve la carne, cubre con agua y cuece 40 min.', 'Añade la patata y cuece 20 min más.'],
  },
  {
    id: 'albondigas', nombre: 'Albóndigas en salsa con arroz', momentos: ['comida'], grupo: 'carne', minutos: 45,
    ing: [['carne_picada', 120], ['huevos', 0.25], ['cebolla', 40], ['ajo', 3], ['tomate_triturado', 80], ['arroz_largo', 60], ['aove', 10]],
    pasos: ['Mezcla la carne con el huevo, ajo picado y sal; forma bolas.', 'Dóralas en el aceite y resérvalas.', 'Sofríe la cebolla, añade el tomate y las albóndigas; cocina 20 min.', 'Sirve con arroz cocido.'],
  },
  {
    id: 'merluza-verde', nombre: 'Merluza en salsa verde con patatas', momentos: ['comida', 'cena'], grupo: 'pescado', minutos: 30,
    ing: [['merluza', 150], ['patata', 150], ['guisantes', 40], ['ajo', 5], ['caldo_pescado', 100], ['aove', 10]],
    pasos: ['Cuece la patata en rodajas 15 min.', 'Dora el ajo laminado, añade una cucharadita de harina y el caldo poco a poco.', 'Añade la merluza y los guisantes; cocina 6-8 min moviendo la cazuela.', 'Sirve con perejil y las patatas.'],
  },
  {
    id: 'salmon-horno', nombre: 'Salmón al horno con verduras', momentos: ['comida', 'cena'], grupo: 'pescado', minutos: 30,
    ing: [['salmon', 150], ['calabacin', 100], ['zanahoria', 60], ['patata', 120], ['aove', 10]],
    pasos: ['Horno a 200 °C. Hornea la patata en rodajas finas 10 min.', 'Añade calabacín y zanahoria en tiras con aceite y sal.', 'Coloca el salmón encima y hornea 12-15 min más.'],
  },
  {
    id: 'sardinas-ensalada', nombre: 'Sardinas a la plancha con patata y ensalada', momentos: ['comida', 'cena'], grupo: 'pescado', minutos: 25,
    ing: [['sardinas', 200], ['patata', 150], ['lechuga', 80], ['tomate', 100], ['cebolla', 20], ['aove', 10]],
    pasos: ['Cuece la patata con piel 20 min.', 'Haz las sardinas a la plancha con sal gruesa.', 'Prepara la ensalada con lechuga, tomate y cebolla y aliña.'],
  },
  {
    id: 'panga-panadera', nombre: 'Pescado al horno con patatas panaderas', momentos: ['comida', 'cena'], grupo: 'pescado', minutos: 40,
    ing: [['panga', 150], ['patata', 200], ['cebolla', 50], ['ajo', 3], ['aove', 15]],
    pasos: ['Horno a 190 °C. Hornea patata y cebolla en láminas con aceite 25 min.', 'Coloca el pescado encima con ajo y perejil.', 'Hornea 10-12 min más.'],
  },
  {
    id: 'bacalao-tomate', nombre: 'Bacalao con tomate y pimientos', momentos: ['comida'], grupo: 'pescado', minutos: 35,
    ing: [['bacalao', 150], ['tomate_triturado', 120], ['pimiento_rojo', 40], ['cebolla', 50], ['patata', 120], ['aove', 10]],
    pasos: ['Cuece la patata en dados 15 min.', 'Sofríe cebolla y pimiento; añade el tomate y cocina 10 min.', 'Añade el bacalao en trozos y cocina 8 min tapado.', 'Sirve con la patata.'],
  },
  {
    id: 'arroz-tres-delicias', nombre: 'Arroz salteado con huevo y verduras', momentos: ['comida', 'cena'], grupo: 'huevo', minutos: 25,
    ing: [['arroz_largo', 80], ['huevos', 1], ['guisantes', 40], ['zanahoria', 40], ['pavo_pechuga', 50], ['aove', 10]],
    pasos: ['Cuece el arroz y escúrrelo.', 'Haz una tortilla fina y córtala en tiras.', 'Saltea zanahoria en dados, guisantes y pavo en tacos.', 'Añade el arroz y la tortilla y saltea 2 min.'],
  },
  {
    id: 'berenjenas-rellenas', nombre: 'Berenjenas rellenas de carne', momentos: ['comida', 'cena'], grupo: 'carne', minutos: 50,
    ing: [['berenjena', 200], ['carne_picada', 80], ['tomate_triturado', 60], ['cebolla', 40], ['queso_rallado', 20], ['aove', 10]],
    pasos: ['Parte las berenjenas a lo largo y hornéalas 20 min a 200 °C.', 'Vacíalas y pica la pulpa.', 'Sofríe cebolla, carne, la pulpa y el tomate 10 min.', 'Rellena, cubre con queso y gratina 10 min.'],
  },
  // ---------- Cenas ----------
  {
    id: 'tortilla-ensalada', nombre: 'Tortilla de patatas con ensalada', momentos: ['cena'], grupo: 'huevo', minutos: 35,
    ing: [['huevos', 2], ['patata', 150], ['cebolla', 40], ['aove', 15], ['lechuga', 70], ['tomate', 80]],
    pasos: ['Pocha patata y cebolla en láminas a fuego suave 20 min; escurre el aceite.', 'Mezcla con los huevos batidos y sal.', 'Cuaja la tortilla por los dos lados.', 'Acompaña con ensalada de lechuga y tomate.'],
  },
  {
    id: 'crema-calabacin-pollo', nombre: 'Crema de calabacín y pechuga a la plancha', momentos: ['cena'], grupo: 'carne', minutos: 30,
    ing: [['calabacin', 250], ['puerro', 40], ['patata', 60], ['pollo_pechuga', 120], ['aove', 10]],
    pasos: ['Rehoga el puerro, añade calabacín y patata troceados y cubre de agua. Cuece 15 min.', 'Tritura y ajusta de sal.', 'Haz la pechuga a la plancha y sírvela con la crema.'],
  },
  {
    id: 'revuelto-champis', nombre: 'Revuelto de champiñones y espinacas', momentos: ['cena'], grupo: 'huevo', minutos: 15,
    ing: [['huevos', 2], ['champinones', 100], ['espinacas', 100], ['ajo', 3], ['aove', 10]],
    pasos: ['Saltea el ajo y los champiñones laminados.', 'Añade las espinacas y deja que se hagan.', 'Incorpora los huevos batidos y cuaja a fuego suave.'],
  },
  {
    id: 'ensalada-garbanzos', nombre: 'Ensalada de garbanzos y atún', momentos: ['cena'], grupo: 'legumbre', minutos: 15,
    ing: [['garbanzos_cocidos', 120], ['atun', 55], ['tomate', 100], ['pimiento_verde', 30], ['cebolla', 20], ['huevos', 1], ['aove', 10]],
    pasos: ['Cuece el huevo 10 min.', 'Pica tomate, pimiento y cebolla.', 'Mezcla con los garbanzos lavados, el atún y el huevo; aliña con aceite y vinagre.'],
  },
  {
    id: 'ensalada-lentejas', nombre: 'Ensalada templada de lentejas', momentos: ['cena'], grupo: 'legumbre', minutos: 10,
    ing: [['lentejas_cocidas', 130], ['tomate', 80], ['pimiento_rojo', 30], ['cebolla', 20], ['huevos', 1], ['aove', 10]],
    pasos: ['Cuece el huevo 10 min.', 'Lava y escurre las lentejas.', 'Mezcla con las verduras picadas y el huevo; aliña.'],
  },
  {
    id: 'wraps-pollo', nombre: 'Wraps de pollo y verduras', momentos: ['cena'], grupo: 'carne', minutos: 20,
    ing: [['tortillas_trigo', 100], ['pollo_pechuga', 110], ['pimiento_rojo', 50], ['cebolla', 40], ['lechuga', 40], ['queso_rallado', 15], ['aove', 5]],
    pasos: ['Saltea el pollo en tiras con pimiento y cebolla, sal y pimentón.', 'Calienta las tortillas en la sartén.', 'Rellena con el salteado, lechuga y queso, y enrolla.'],
  },
  {
    id: 'merluza-judias', nombre: 'Merluza a la plancha con judías verdes', momentos: ['cena'], grupo: 'pescado', minutos: 25,
    ing: [['merluza', 150], ['judias_verdes', 150], ['patata', 100], ['ajo', 4], ['aove', 10]],
    pasos: ['Cuece judías y patata 15 min.', 'Rehógalas con ajo laminado.', 'Haz la merluza a la plancha y sirve.'],
  },
  {
    id: 'pavo-brocoli', nombre: 'Pavo a la plancha con brócoli salteado', momentos: ['cena'], grupo: 'carne', minutos: 20,
    ing: [['pavo_pechuga', 130], ['brocoli', 200], ['ajo', 4], ['aove', 10]],
    pasos: ['Cuece el brócoli 4 min al dente.', 'Saltéalo con ajo.', 'Haz el pavo a la plancha y sirve junto.'],
  },
  {
    id: 'crema-calabaza', nombre: 'Crema de calabaza con huevo duro', momentos: ['cena'], grupo: 'verdura', minutos: 30,
    ing: [['calabaza', 250], ['zanahoria', 50], ['cebolla', 40], ['puerro', 30], ['caldo_pollo', 150], ['huevos', 1], ['aove', 10]],
    pasos: ['Rehoga cebolla y puerro.', 'Añade calabaza y zanahoria troceadas y el caldo; cuece 20 min.', 'Tritura. Sirve con el huevo duro picado por encima.'],
  },
  {
    id: 'pisto-huevo', nombre: 'Pisto con huevo', momentos: ['cena'], grupo: 'verdura', minutos: 40,
    ing: [['calabacin', 120], ['berenjena', 100], ['pimiento_rojo', 50], ['pimiento_verde', 40], ['cebolla', 50], ['tomate_triturado', 100], ['huevos', 1], ['aove', 15]],
    pasos: ['Sofríe cebolla y pimientos 10 min.', 'Añade berenjena y calabacín en dados; 10 min.', 'Añade el tomate y cocina 15 min.', 'Cuaja un huevo encima o sírvelo con huevo a la plancha.'],
  },
  {
    id: 'sopa-fideos', nombre: 'Sopa de fideos con pollo', momentos: ['cena'], grupo: 'carne', minutos: 20,
    ing: [['caldo_pollo', 350], ['fideo', 30], ['pollo_pechuga', 60], ['zanahoria', 30], ['huevos', 0.5]],
    pasos: ['Cuece la pechuga y la zanahoria en el caldo 10 min y desmenuza el pollo.', 'Añade los fideos y cuece 5 min.', 'Sirve con huevo duro picado.'],
  },
  {
    id: 'coliflor-gratinada', nombre: 'Coliflor gratinada con huevo', momentos: ['cena'], grupo: 'verdura', minutos: 35,
    ing: [['coliflor', 250], ['leche', 80], ['queso_rallado', 25], ['huevos', 1], ['aove', 5]],
    pasos: ['Cuece la coliflor en ramilletes 8 min.', 'Ponla en una fuente con el huevo duro troceado.', 'Mezcla la leche con la mitad del queso, viértela por encima y cubre con el resto.', 'Gratina 10 min.'],
  },
]
