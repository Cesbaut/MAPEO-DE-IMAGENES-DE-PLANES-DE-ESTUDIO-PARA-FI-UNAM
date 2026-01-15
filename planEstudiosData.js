//MAPEO DE IMAGENES DE PLANES DE ESTUDIO DE LA FACULTAD DE INGENIERIA DE LA UNAM



export const areasColors = {
    basica: { bg: "#ffff8d", text: "#333", border: "#fbc02d" },
    ingenieria: { bg: "#e0f7fa", text: "#006064", border: "#4dd0e1" },
    aplicada: { bg: "#e8eaf6", text: "#1a237e", border: "#7986cb" },
    sociales: { bg: "#e8f5e9", text: "#1b5e20", border: "#81c784" },
    convenientes: { bg: "#fff3e0", text: "#e65100", border: "#ffb74d" },
    economicas: { bg: "#f3e5f5", text: "#4a148c", border: "#ce93d8" },
    biomedicos: { bg: "#fce4ec", text: "#880e4f", border: "#f06292" }
};


//CLAVES MAYORES A 9000 SON INVENTADAS DEBIDO A QUE SON OPTATIVAS NO HAY NUMERO

export const plans = {
    computacion: {
        title: "Ingeniería en Computación 2023",
        totalMaterias: 53,
        baseW: 735,
        boxW: 92,
        boxH: 60,
        xPositions: [39, 138, 241, 343, 445, 544],
        yPositions: [99, 171, 245, 318, 391, 465, 538, 611, 685, 758],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 1123, nombre: "Química L+", area: "basica" },
                    { clave: 1130, nombre: "Fundamentos de Física L", area: "basica" },
                    { clave: 1122, nombre: "Fundamentos de Programación L", area: "aplicada" },
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" }
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 1228, nombre: "Mecánica", area: "basica" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" },
                    { clave: 1227, nombre: "Estructura de Datos y Algoritmos I L", area: "ingenieria" }
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1436, nombre: "Probabilidad", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" },
                    { clave: 1317, nombre: "Estructura de Datos y Algoritmos II", area: "ingenieria" },
                    { clave: 1323, nombre: "Programación Orientada a Objetos L", area: "aplicada" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 1445, nombre: "Fundamentos de Estadística", area: "basica" },
                    { clave: 1414, nombre: "Electricidad y Magnetismo L+", area: "basica" },
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 1424, nombre: "Matemáticas Avanzadas", area: "basica" },
                    { clave: 119, nombre: "Estructuras Discretas", area: "ingenieria" }
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 1503, nombre: "Estructura y Programación de Computadoras", area: "ingenieria" },
                    { clave: 138, nombre: "Dispositivos Electrónicos L+", area: "ingenieria" },
                    { clave: 442, nombre: "Lenguajes Formales y Autómatas", area: "ingenieria" },
                    { clave: 1473, nombre: "Señales y Sistemas L+", area: "ingenieria" },
                    { clave: 1531, nombre: "Ingeniería de Software", area: "ingenieria" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 840, nombre: "Sistemas Operativos", area: "ingenieria" },
                    { clave: 1645, nombre: "Diseño Digital Moderno L+", area: "ingenieria" },
                    { clave: 1644, nombre: "Bases de Datos L+", area: "ingenieria" },
                    { clave: 1562, nombre: "Circuitos Eléctricos L+", area: "ingenieria" },
                    { clave: 1643, nombre: "Administración de Proyectos de Software", area: "ingenieria" }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 1537, nombre: "Finanzas en la Ingeniería en Computación", area: "aplicada" },
                    { clave: 1535, nombre: "Diseño Digital VLSI L", area: "ingenieria" },
                    { clave: 406, nombre: "Inteligencia Artificial", area: "aplicada" },
                    { clave: 434, nombre: "Compiladores", area: "aplicada" },
                    { clave: 1686, nombre: "Sistemas de Comunicaciones L+", area: "ingenieria" },
                    { clave: 1413, nombre: "Introducción a la Economía", area: "sociales" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 9001, nombre: "Optativa de Ciencias Sociales y Humanidades", area: "sociales" },
                    { clave: 1672, nombre: "Microcomputadoras L+", area: "aplicada" },
                    { clave: 1590, nombre: "Computación Gráfica e Interacción Humano-Comp L+", area: "aplicada" },
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" },
                    { clave: 1598, nombre: "Redes de Datos Seguras L+", area: "aplicada" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 1867, nombre: "Organización y Arquitectura de Computadoras L+", area: "aplicada" },
                    { clave: 1858, nombre: "Fundamentos de Sistemas Embebidos L", area: "aplicada" },
                    { clave: 1959, nombre: "Sistemas Distribuidos", area: "aplicada" },
                    { clave: 9002, nombre: "Optativa de Campo de Profundización I", area: "aplicada" },
                    { clave: 2080, nombre: "Recursos y Necesidades de México", area: "sociales" }
                ]
            },
            {
                semestre: 10,
                materias: [
                    { clave: 9003, nombre: "Optativa de Campo de Profundización II", area: "aplicada" },
                    { clave: 9004, nombre: "Optativa de Campo de Profundización III", area: "aplicada" },
                    { clave: 9005, nombre: "Optativa de Campo de Profundización IV", area: "aplicada" },
                    { clave: 9006, nombre: "Optativa de Campo de Profundización V", area: "aplicada" },
                    { clave: 9007, nombre: "Optativa de Campo de Profundización VI", area: "aplicada" }
                ]
            }
        ]
    },
    aeroespacial: {
        title: "Ingeniería Aeroespacial 2023",
        totalMaterias: 59,
        baseW: 778,
        boxW: 85,
        boxH: 56,
        xPositions: [38, 132, 228, 326, 424, 518, 610],
        yPositions: [100, 168, 238, 308, 378, 448, 516, 586, 656, 726],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 1123, nombre: "Química L+", area: "basica" },
                    { clave: 1130, nombre: "Fundamentos de Física L", area: "basica" },
                    { clave: 1144, nombre: "Introducción a la Ing. Aeroespacial", area: "convenientes" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" },
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" }
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 1228, nombre: "Estática", area: "basica" },
                    { clave: 1245, nombre: "Medio Ambiente Aeroespacial", area: "ingenieria" },
                    { clave: 1122, nombre: "Fundamentos de Programación L", area: "aplicada" },
                    { clave: 1219, nombre: "Dibujo Industrial L", area: "convenientes" }
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1436, nombre: "Fundamentos de Prob y Estad", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 1328, nombre: "Cinemática y Dinámica", area: "basica" },
                    { clave: 1437, nombre: "Termodinámica L+", area: "basica" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 1473, nombre: "Análisis de Sistemas y Señales L+", area: "ingenieria" },
                    { clave: 1414, nombre: "Electricidad y Magnetismo L+", area: "basica" },
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 1424, nombre: "Matemáticas Avanzadas", area: "basica" },
                    { clave: 1476, nombre: "Fundamentos de Mecánica de Vuelo", area: "ingenieria" },
                    { clave: 9001, nombre: "Optativa de CSH", area: "sociales" }
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 1562, nombre: "Análisis de Circuitos Eléctricos L+", area: "ingenieria" },
                    { clave: 879, nombre: "Teoría Electromagnética L+", area: "ingenieria" },
                    { clave: 1477, nombre: "Derecho Aéreo y Espacial", area: "convenientes" },
                    { clave: 462, nombre: "Mecánica de Fluidos I L+", area: "ingenieria" },
                    { clave: 1570, nombre: "Ingeniería de Materiales L+", area: "ingenieria" },
                    { clave: 1413, nombre: "Introducción a la Economía", area: "sociales" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 1618, nombre: "Dispositivos y Cktos Elec L+", area: "ingenieria" },
                    { clave: 1686, nombre: "Sistemas de Comunicaciones L+", area: "ingenieria" },
                    { clave: 508, nombre: "Modelado de Sistemas Físicos", area: "ingenieria" },
                    { clave: 2614, nombre: "Ingeniería Térmica", area: "ingenieria" },
                    { clave: 1540, nombre: "Mecánica de Sólidos", area: "ingenieria" },
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 1617, nombre: "Diseño Digital L+", area: "ingenieria" },
                    { clave: 2714, nombre: "Sist Elec Analógicos L+", area: "ingenieria" },//
                    { clave: 551, nombre: "Control Automático", area: "ingenieria" },
                    { clave: 2713, nombre: "Aerodinámica", area: "aplicada" },
                    { clave: 2715, nombre: "Vibraciones", area: "aplicada" },
                    { clave: 1955, nombre: "Evaluación de Proy de Inversión", area: "sociales" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 2830, nombre: "Fund de Antenas y Sist Radio L+", area: "aplicada" },
                    { clave: 1860, nombre: "Transferencia de Calor L+", area: "ingenieria" },
                    { clave: 2811, nombre: "Aviónica I", area: "aplicada" },
                    { clave: 2831, nombre: "Sistemas de Propulsión", area: "aplicada" },
                    { clave: 2828, nombre: "Estructuras Aeroespaciales", area: "aplicada" },
                    { clave: 2812, nombre: "Desarrollo de Emprendedores", area: "sociales" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 2980, nombre: "Modelado Basado en Diseño L", area: "aplicada" },
                    { clave: 9002, nombre: "Oblig Elección Campo I", area: "aplicada" },
                    { clave: 9003, nombre: "Oblig Elección Campo II", area: "aplicada" },
                    { clave: 9004, nombre: "Oblig Elección Campo III", area: "aplicada" },
                    { clave: 9005, nombre: "Oblig Elección Campo IV", area: "aplicada" },
                    { clave: 2080, nombre: "Recursos y Necesidades de México", area: "sociales" }
                ]
            },
            {
                semestre: 10,
                materias: [
                    { clave: 9006, nombre: "Optativa de Campo II", area: "aplicada", xIdx: 2 },
                    { clave: 9007, nombre: "Optativa de Campo III", area: "aplicada", xIdx: 3 },
                    { clave: 9008, nombre: "Optativa de Campo IV", area: "aplicada", xIdx: 4 },
                    { clave: 9009, nombre: "Optativa Ciencias Ec-Adm", area: "sociales", xIdx: 5 }
                ]
            }
        ]
    },
    civil: {
        title: "Ingeniería Civil 2023",
        totalMaterias: 63,
        baseW: 800,
        boxW: 83,
        boxH: 60,
        xPositions: [35, 125, 215, 307, 400, 486, 575],
        yPositions: [97, 165, 233, 301, 369, 437, 507, 575, 645, 713],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 1128, nombre: "Representaciones Gráficas P", area: "convenientes" },
                    { clave: 1127, nombre: "Programación Básica P", area: "convenientes" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" },
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" }
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 1223, nombre: "Estática", area: "basica" },
                    { clave: 1506, nombre: "Geología", area: "convenientes" },
                    { clave: 1229, nombre: "Geomática Básica P", area: "aplicada" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" }
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1322, nombre: "Cinemática y Dinámica", area: "basica" },
                    { clave: 275, nombre: "Estructuras Isostáticas", area: "ingenieria" },
                    { clave: 1407, nombre: "Recursos de la Construcción L", area: "aplicada" },
                    { clave: 1333, nombre: "Sist. Termodinámicos y Electro.", area: "basica" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 1436, nombre: "Probabilidad", area: "basica" },
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 1450, nombre: "Sistemas Químicos en Ingeniería L+", area: "basica" },
                    { clave: 465, nombre: "Mecánica de Materiales I L", area: "ingenieria" },
                    { clave: 1444, nombre: "Proc. Constructivos de Elem. L", area: "aplicada" },
                    { clave: 9002, nombre: "Optativa de CSH", area: "sociales" },
                    { clave: 1555, nombre: "Fund. Mecánica del Medio Continuo", area: "ingenieria" }
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 387, nombre: "Ingeniería de Sistemas I L", area: "ingenieria" },
                    { clave: 1402, nombre: "Hidráulica Básica L", area: "ingenieria" },
                    { clave: 1595, nombre: "Ingeniería Ambiental I L", area: "ingenieria" },
                    { clave: 466, nombre: "Mecánica de Materiales II L", area: "ingenieria" },
                    { clave: 1596, nombre: "Programación y Presupuestación", area: "aplicada" },
                    { clave: 1413, nombre: "Introducción a la Economía", area: "sociales" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 1731, nombre: "Ingeniería de Sistemas II L", area: "ingenieria" },
                    { clave: 1730, nombre: "Hidráulica de Máquinas y Trans. L", area: "ingenieria" },
                    { clave: 2601, nombre: "Ingeniería Ambiental II L", area: "aplicada" },
                    { clave: 2600, nombre: "Estadística Aplicada a Ing. Civil", area: "ingenieria" },
                    { clave: 1601, nombre: "Comportamiento de Suelos L", area: "ingenieria" },
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 642, nombre: "Planeación", area: "ingenieria" },
                    { clave: 1507, nombre: "Hidráulica de Canales L", area: "ingenieria" },
                    { clave: 1703, nombre: "Análisis Estructural", area: "ingenieria" },
                    { clave: 1714, nombre: "Mecánica de Suelos L", area: "ingenieria" },
                    { clave: 1608, nombre: "Movimiento de Tierras L", area: "aplicada" },
                    { clave: 32, nombre: "Abastecimiento de Agua Potable", area: "aplicada" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 2800, nombre: "Alcantarillado Sanitario y Pluvial", area: "aplicada" },
                    { clave: 379, nombre: "Hidrología", area: "ingenieria" },
                    { clave: 2801, nombre: "Dimensionamiento de Elem. Est.", area: "aplicada" },
                    { clave: 152, nombre: "Cimentaciones", area: "aplicada" },
                    { clave: 234, nombre: "Edificación", area: "aplicada" },
                    { clave: 2803, nombre: "Ingeniería de Tránsito L", area: "aplicada" },
                    { clave: 9004, nombre: "Optativa de CSH", area: "sociales" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 2156, nombre: "Evaluación de Proyectos", area: "aplicada" },
                    { clave: 610, nombre: "Obras Hidráulicas", area: "aplicada" },
                    { clave: 230, nombre: "Diseño Estructural", area: "aplicada" },
                    { clave: 1935, nombre: "Tratamiento de Aguas Residuales L", area: "aplicada" },
                    { clave: 2080, nombre: "Recursos y Necesidades de México", area: "sociales" },
                    { clave: 2913, nombre: "Ingeniería del Transporte I", area: "aplicada" }
                ]
            },
            {
                semestre: 10,
                materias: [
                    { clave: 1760, nombre: "Administración en Ingeniería", area: "convenientes", xIdx: 0 },
                    { clave: 9010, nombre: "Optativa Créditos Restantes I", area: "aplicada", xIdx: 1 },
                    { clave: 9011, nombre: "Optativa Créditos Restantes II", area: "aplicada", xIdx: 2 },
                    { clave: 9012, nombre: "Optativa Créditos Restantes III", area: "aplicada", xIdx: 3 },
                    { clave: 9013, nombre: "Optativa Créditos Restantes IV", area: "aplicada", xIdx: 4 },
                    { clave: 2915, nombre: "Ingeniería del Transporte II", area: "aplicada", xIdx: 5 },
                    { clave: 2916, nombre: "Integración de Proyectos P", area: "aplicada", xIdx: 6 }
                ]
            }
        ]
    },
    geomatica: {
        title: "Ingeniería Geomática 2023",
        totalMaterias: 55,
        baseW: 800,
        boxW: 83,
        boxH: 60,
        xPositions: [28, 115, 207, 297, 390, 476, 565],
        yPositions: [108, 175, 242, 309, 378, 445, 513, 581, 649, 717],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 1128, nombre: "Representaciones Gráficas P", area: "convenientes" },
                    { clave: 1110, nombre: "Prácticas de Topografía I", area: "ingenieria" },
                    { clave: 1114, nombre: "Topografía I", area: "ingenieria" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" },
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" }
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 1223, nombre: "Estática", area: "basica" },
                    { clave: 1127, nombre: "Programación Básica P", area: "convenientes" },
                    { clave: 1218, nombre: "Topografía II", area: "ingenieria" },
                    { clave: 1217, nombre: "Prácticas de Topografía II", area: "ingenieria" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" }
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1322, nombre: "Cinemática y Dinámica", area: "basica" },
                    { clave: 1436, nombre: "Probabilidad", area: "basica" },
                    { clave: 1434, nombre: "Fotogrametría L", area: "ingenieria" },
                    { clave: 9001, nombre: "Optativa de CSH", area: "sociales" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 1446, nombre: "Electromagnetismo y Óptica L", area: "basica" },
                    { clave: 1447, nombre: "Estadística Aplicada a Ing. Geomática", area: "basica" },
                    { clave: 1448, nombre: "Geodesia I P", area: "ingenieria" },
                    { clave: 1449, nombre: "Procesos Fotogramétricos L", area: "ingenieria" }
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 1543, nombre: "Modelación Matemática", area: "ingenieria" },
                    { clave: 1750, nombre: "Cartografía L", area: "ingenieria" },
                    { clave: 1542, nombre: "Geología y Geomorfología P", area: "convenientes" },
                    { clave: 1533, nombre: "Geodesia II P", area: "ingenieria" },
                    { clave: 1534, nombre: "Intro. a Bases de Datos Espaciales", area: "aplicada" },
                    { clave: 1413, nombre: "Introducción a la Economía", area: "sociales" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" },
                    { clave: 1637, nombre: "Teoría de los Errores", area: "ingenieria" },
                    { clave: 1647, nombre: "Sistemas de Posicionamiento Global P", area: "aplicada" },
                    { clave: 1646, nombre: "Geodesia III", area: "ingenieria" },
                    { clave: 1652, nombre: "Sistemas de Información Geográfica I L", area: "aplicada" }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 1581, nombre: "Hidráulica e Hidrología", area: "aplicada" },
                    { clave: 1548, nombre: "Cálculo de Ajustes", area: "ingenieria" },
                    { clave: 2070, nombre: "Topografía de Yacimientos Min. P", area: "aplicada" },
                    { clave: 1689, nombre: "Percepción Remota I L", area: "ingenieria" },
                    { clave: 1753, nombre: "Sistemas de Información Geográfica II L", area: "aplicada" },
                    { clave: 9002, nombre: "Optativa de CSH", area: "sociales" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 1649, nombre: "Legis. Aplicada a Ing. Geomática", area: "aplicada" },
                    { clave: 1679, nombre: "Proy. Geom. de Obras de Infra. Lineal", area: "aplicada" },
                    { clave: 1599, nombre: "Fundamentos de Catastro L", area: "aplicada" },
                    { clave: 1752, nombre: "Percepción Remota II L", area: "ingenieria" },
                    { clave: 1648, nombre: "Gestión Ambiental", area: "convenientes" },
                    { clave: 2080, nombre: "Recursos y Necesidades de México", area: "sociales" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 9010, nombre: "Asignatura Optativa", area: "aplicada" },
                    { clave: 9011, nombre: "Asignatura Optativa", area: "aplicada" },
                    { clave: 9012, nombre: "Asignatura Optativa", area: "aplicada" },
                    { clave: 9013, nombre: "Asignatura Optativa", area: "aplicada" },
                    { clave: 1854, nombre: "Proyecto Geomático", area: "aplicada", xIdx: 4 },
                    { clave: 1960, nombre: "Prácticas Profesionales P", area: "aplicada", xIdx: 5 },
                    { clave: 1947, nombre: "Administración de Proyectos", area: "aplicada", xIdx: 6 }
                ]
            }
        ]
    },
    ambiental: {
        title: "Ingeniería Ambiental 2023", //SIN NUMEROS EN IMAGEN, PERO SE VERIFICARON
        totalMaterias: 60,
        baseW: 800,
        boxW: 86,
        boxH: 60,
        xPositions: [127, 215, 312, 407, 498, 587],
        yPositions: [110, 178, 246, 320, 390, 463, 533, 603, 673, 743],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" },
                    { clave: 1127, nombre: "Programación Básica P", area: "convenientes" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1128, nombre: "Representaciones Gráficas P", area: "convenientes" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" },
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1436, nombre: "Probabilidad", area: "basica" },
                    { clave: 1230, nombre: "Introduccion al estudio del medio ambiente", area: "convenientes" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1231, nombre: "Química Inorgánica L+", area: "basica" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" },
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1569, nombre: "Estadística", area: "basica" },
                    { clave: 2211, nombre: "Física Experimental L", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 1335, nombre: "Fisicoquímica para Ing. Ambiental", area: "basica" },
                    { clave: 9001, nombre: "Optativa de CSH", area: "sociales" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 2080, nombre: "Recursos y Nec. de México", area: "sociales" },
                    { clave: 1437, nombre: "Termodinámica L+", area: "basica" },
                    { clave: 1228, nombre: "Mecánica", area: "basica" },
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 1475, nombre: "Química Orgánica L+", area: "basica" },
                    { clave: 1474, nombre: "Biología", area: "basica" },
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 1506, nombre: "Geología", area: "convenientes" },
                    { clave: 2505, nombre: "Transferencia de Masa y Energía", area: "ingenieria" },
                    { clave: 2502, nombre: "Mecánica de Fluidos para Ing. Ambiental", area: "ingenieria" },
                    { clave: 1886, nombre: "Ecología e Ingeniería", area: "ingenieria" },
                    { clave: 1887, nombre: "Ingeniería de Procesos Biológicos L", area: "ingenieria" },
                    { clave: 1413, nombre: "Introducción a la Economía", area: "sociales" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 2612, nombre: "Hidrología Superficial", area: "ingenieria" },
                    { clave: 2613, nombre: "Transp. y Disp. de Contam. Atmos.", area: "ingenieria" },
                    { clave: 2608, nombre: "Conductos a Presión y Sup. Libre L", area: "ingenieria" },
                    { clave: 2609, nombre: "Conocimiento Territorial L", area: "convenientes" },//NO ES L+
                    { clave: 2611, nombre: "Evaluación de la Calidad del Agua L", area: "aplicada" }, //NO ES L+
                    { clave: 2610, nombre: "Economía Ambiental y Ecológica", area: "economicas" }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 1088, nombre: "Hidrogeología L P", area: "aplicada" },
                    { clave: 2710, nombre: "Evaluación de la Calidad del Aire L+", area: "aplicada" },
                    { clave: 2712, nombre: "Op. y Procesos Unitarios L", area: "ingenieria" },
                    { clave: 2711, nombre: "Gestión Int. de Resid. Sól. Urb.", area: "ingenieria" },
                    { clave: 9014, nombre: "Optativa Conveniente", area: "convenientes" },
                    { clave: 642, nombre: "Planeación", area: "economicas" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 2822, nombre: "Mat. y Residuos Peligrosos", area: "aplicada" },
                    { clave: 2819, nombre: "Control de Emisiones a la Atm.", area: "aplicada" },
                    { clave: 2823, nombre: "Proy. de Plantas de Trat. Agua", area: "aplicada" },
                    { clave: 2821, nombre: "Gestión Int. de Resid. Man. Esp.", area: "aplicada" },
                    { clave: 2818, nombre: "Contaminación por Ruido", area: "aplicada" },
                    { clave: 2820, nombre: "Evaluación Ambiental Estratégica", area: "economicas" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 2824, nombre: "Control de Contam. Suelos y Acuíf.", area: "aplicada" },
                    { clave: 9002, nombre: "Obligatoria Campo Profundización", area: "aplicada" },
                    { clave: 2826, nombre: "Proy. Plantas Trat. Agua Res.", area: "aplicada" },
                    { clave: 2827, nombre: "Sist. de Recup. Recursos y Energía", area: "aplicada" },
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" },
                    { clave: 2825, nombre: "Evaluación de Impacto Ambiental", area: "economicas" }
                ]
            },
            {
                semestre: 10,
                materias: [
                    { clave: 9003, nombre: "Obligatoria Campo Prof.", area: "aplicada" },
                    { clave: 9004, nombre: "Obligatoria Campo Prof.", area: "aplicada" },
                    { clave: 9005, nombre: "Optativa Campo Prof.", area: "aplicada" },
                    { clave: 9006, nombre: "Optativa Campo Prof.", area: "aplicada" },
                    { clave: 9007, nombre: "Optativa Campo Prof.", area: "aplicada" },
                    { clave: 2829, nombre: "Evaluación de Riesgo Ambiental", area: "economicas" }
                ]
            }
        ]
    },
    geofisica: {
        title: "Ingeniería Geofísica 2023",
        totalMaterias: 56,
        baseW: 658,
        boxW: 83,
        boxH: 65,
        xPositions: [35, 125, 215, 307, 400, 486, 575],
        yPositions: [97, 168, 243, 316, 389, 462, 535, 608, 681, 754],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 1125, nombre: "Química de Ciencias de la Tierra L+", area: "basica" },
                    { clave: 2211, nombre: "Física Experimental L", area: "basica" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" },
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" }
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 1228, nombre: "Mecánica", area: "basica" },
                    { clave: 1327, nombre: "Geología Física L P", area: "ingenieria" },
                    { clave: 1067, nombre: "Geometría Descriptiva Aplicada", area: "convenientes" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" }
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1437, nombre: "Termodinámica L+", area: "basica" },
                    { clave: 487, nombre: "Mineralogía L", area: "ingenieria" },
                    { clave: 1438, nombre: "Técnicas Geológicas de Campo P+", area: "ingenieria" },
                    { clave: 1122, nombre: "Fundamentos de Programación L", area: "convenientes" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 1436, nombre: "Probabilidad", area: "basica" },
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 1414, nombre: "Electricidad y Magnetismo L+", area: "basica" },
                    { clave: 1137, nombre: "Petrología L", area: "ingenieria" },
                    { clave: 1468, nombre: "Introducción a la Geofísica P", area: "ingenieria" },
                    { clave: 824, nombre: "Sedimentología L P", area: "ingenieria" }
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 1569, nombre: "Estadística", area: "basica" },
                    { clave: 2504, nombre: "Variable Compleja Aplicada a Geofísica", area: "ingenieria" },
                    { clave: 531, nombre: "Mecánica del Medio Continuo", area: "ingenieria" },
                    { clave: 2503, nombre: "Teoría del Potencial Aplicada a Geof.", area: "ingenieria" },
                    { clave: 1727, nombre: "Estratigrafía P", area: "ingenieria" },
                    { clave: 9001, nombre: "Optativa de CSH", area: "sociales" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 2605, nombre: "Análisis Espectral de Señales", area: "ingenieria" },
                    { clave: 2606, nombre: "Física de las Ondas", area: "ingenieria" },
                    { clave: 1572, nombre: "Geología Estructural P", area: "ingenieria" },
                    { clave: 2607, nombre: "Fundamentos de Teoría Electromag.", area: "ingenieria" },
                    { clave: 9014, nombre: "Optativa Conveniente", area: "convenientes" },
                    { clave: 1413, nombre: "Introducción a la Economía", area: "sociales" }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 2707, nombre: "Intro. al Diseño de Filtros Digitales", area: "ingenieria" },
                    { clave: 2709, nombre: "Prospección Sísmica I", area: "aplicada" },
                    { clave: 9002, nombre: "Asignatura de Campo de Prof.", area: "aplicada" },
                    { clave: 2708, nombre: "Prospección Gravimétrica y Mag. P+", area: "aplicada" },
                    { clave: 1587, nombre: "Geología de México", area: "aplicada" },
                    { clave: 9015, nombre: "Optativa Conveniente", area: "convenientes" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 2815, nombre: "Intro. al Tratamiento de Señales", area: "ingenieria" },
                    { clave: 2817, nombre: "Prospección Sísmica II", area: "aplicada" },
                    { clave: 9003, nombre: "Asignatura de Campo de Prof.", area: "aplicada" },
                    { clave: 2816, nombre: "Prospección Eléctrica P+", area: "aplicada" },
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 2094, nombre: "Petrofísica y Registro Geofísicos P", area: "aplicada" },
                    { clave: 2966, nombre: "Inversión de Datos Geofísicos", area: "aplicada" },
                    { clave: 9004, nombre: "Asignatura de Campo de Prof.", area: "aplicada" },
                    { clave: 2967, nombre: "Prospección Electromagnética P+", area: "aplicada" },
                    { clave: 2080, nombre: "Recursos y Necesidades de México", area: "sociales" }
                ]
            },
            {
                semestre: 10,
                materias: [
                    { clave: 2969, nombre: "Procesamiento de Datos Geofísicos L", area: "aplicada" },
                    { clave: 2968, nombre: "Geofísica Integral P", area: "aplicada" },
                    { clave: 9005, nombre: "Asignatura de Campo de Prof.", area: "aplicada" },
                    { clave: 9006, nombre: "Asignatura de Campo de Prof.", area: "aplicada" }
                ]
            }
        ]
    },
    geologica: {
        title: "Ingeniería Geológica 2023",
        totalMaterias: 55,
        baseW: 700,
        boxW: 90,
        boxH: 65,
        xPositions: [35, 130, 230, 325, 425, 518],
        yPositions: [95, 170, 244, 317, 390, 463, 536, 609, 682, 755],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 1125, nombre: "Química de Ciencias de la Tierra L+", area: "basica" },
                    { clave: 54, nombre: "Dibujo", area: "convenientes" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" },
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" }
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 1228, nombre: "Mecánica", area: "basica" },
                    { clave: 1122, nombre: "Fundamentos de Programación L", area: "convenientes" },
                    { clave: 1067, nombre: "Geometría Descriptiva Aplicada", area: "convenientes" }
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1328, nombre: "Física L", area: "basica" },
                    { clave: 1329, nombre: "Paleontología General L", area: "ingenieria" },
                    { clave: 1327, nombre: "Geología Física L P", area: "ingenieria" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 1436, nombre: "Probabilidad", area: "basica" },
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 824, nombre: "Sedimentología L P", area: "ingenieria" },
                    { clave: 487, nombre: "Mineralogía L", area: "ingenieria" },
                    { clave: 1438, nombre: "Técnicas Geológicas de Campo P+", area: "ingenieria" },
                    { clave: 1413, nombre: "Introducción a la Economía", area: "sociales" }
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 1569, nombre: "Estadística", area: "basica" },
                    { clave: 1573, nombre: "Geoquímica", area: "ingenieria" },
                    { clave: 1727, nombre: "Estratigrafía P", area: "ingenieria" },
                    { clave: 1574, nombre: "Mineralogía Óptica L", area: "ingenieria" },
                    { clave: 1572, nombre: "Geología Estructural P", area: "ingenieria" },
                    { clave: 1055, nombre: "Lit. Hispanoamericana Contemp.", area: "sociales" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 1576, nombre: "Geomorfología", area: "ingenieria" },
                    { clave: 1575, nombre: "Geología de Campo y Cartografía P+ P", area: "ingenieria" },
                    { clave: 1677, nombre: "Petrología Metamórfica L P", area: "ingenieria" },
                    { clave: 1690, nombre: "Petrología Ígnea L P", area: "ingenieria" },
                    { clave: 1577, nombre: "Prospección Geofísica y Registros", area: "ingenieria" },
                    { clave: 1790, nombre: "Intro. al Análisis Económico Emp.", area: "sociales" }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 1850, nombre: "Metalogenia P", area: "ingenieria" },
                    { clave: 1578, nombre: "Sistemas de Información Geográfica L", area: "aplicada" },
                    { clave: 1579, nombre: "Tectónica P", area: "ingenieria" },
                    { clave: 1729, nombre: "Petrología Sedimentaria L P", area: "ingenieria" },
                    { clave: 1088, nombre: "Hidrogeología L P", area: "aplicada" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 1871, nombre: "Geología Aplicada a la Minería P", area: "aplicada" },
                    { clave: 1583, nombre: "Mecánica de Rocas P", area: "ingenieria" },
                    { clave: 1066, nombre: "Geología del Petróleo P", area: "aplicada" },
                    { clave: 1580, nombre: "Geología Ambiental", area: "aplicada" },
                    { clave: 1582, nombre: "Geología del Subsuelo P", area: "aplicada" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 1061, nombre: "Geol. Aplicada a la Ing. Civil P", area: "aplicada" },
                    { clave: 1585, nombre: "Geología Histórica", area: "ingenieria" },
                    { clave: 1586, nombre: "Proyectos de Ingeniería Geológica", area: "aplicada" },
                    { clave: 1584, nombre: "Geoestadística", area: "apply" },
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" }
                ]
            },
            {
                semestre: 10,
                materias: [
                    { clave: 1587, nombre: "Geología de México", area: "aplicada" },
                    { clave: 9002, nombre: "Optativa", area: "aplicada" },
                    { clave: 9003, nombre: "Optativa", area: "aplicada" },
                    { clave: 9004, nombre: "Optativa", area: "aplicada" },
                    { clave: 2080, nombre: "Recursos y Necesidades de México", area: "sociales" }
                ]
            }
        ]
    },
    telecomunicaciones: {
        title: "Ingeniería en Telecomunicaciones 2023",
        totalMaterias: 55,
        baseW: 750,
        boxW: 78,
        boxH: 65,
        xPositions: [25, 105, 190, 275, 360, 440, 520],
        yPositions: [105, 179, 254, 329, 404, 480, 555, 630, 705],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 1123, nombre: "Química L+", area: "basica" },
                    { clave: 1130, nombre: "Fundamentos de Física L", area: "convenientes" },
                    { clave: 1122, nombre: "Fundamentos de Programación L", area: "convenientes" },
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" }
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 1228, nombre: "Mecánica", area: "basica" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" },
                    { clave: 1227, nombre: "Estructuras de Datos y Algoritmos I L", area: "convenientes" }
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1436, nombre: "Probabilidad", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 1424, nombre: "Matemáticas Avanzadas", area: "basica" },
                    { clave: 1323, nombre: "Programación Orientada a Objetos L", area: "convenientes" },
                    { clave: 1138, nombre: "Principios Prácticos de Electrónica L", area: "ingenieria" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 1451, nombre: "Fundamentos de Óptica L", area: "basica" },
                    { clave: 1414, nombre: "Electricidad y Magnetismo L+", area: "basica" },
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 1452, nombre: "Intro. a la Física del Estado Sólido", area: "basica" },
                    { clave: 1454, nombre: "Sistemas y Señales", area: "ingenieria" },
                    { clave: 1453, nombre: "Sistemas Digitales L+", area: "ingenieria" }
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 1461, nombre: "Fundamentos de Procesos Aleatorios", area: "ingenieria" },
                    { clave: 1458, nombre: "Campos y Ondas", area: "ingenieria" },
                    { clave: 1463, nombre: "Teoría de Circuitos L+", area: "ingenieria" },
                    { clave: 1459, nombre: "Dispositivos de Radiofrecuencia L+", area: "ingenieria" },
                    { clave: 1462, nombre: "Fundamentos de Sist. de Com. L+", area: "ingenieria" },
                    { clave: 1460, nombre: "Elementos de Control", area: "ingenieria" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 1682, nombre: "Medios de Transmisión L+", area: "ingenieria" },
                    { clave: 1469, nombre: "Fund. y Aplic. para el Proc. Dig. Señ.", area: "ingenieria" },
                    { clave: 1470, nombre: "Intro. a la Codificación de Fuente", area: "ingenieria" },
                    { clave: 1467, nombre: "Circuitos de Radiofrecuencia L+", area: "ingenieria" },
                    { clave: 109, nombre: "Comunicaciones Digitales L+", area: "ingenieria" },
                    { clave: 1413, nombre: "Introducción a la Economía", area: "sociales" }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 1773, nombre: "Antenas L+", area: "aplicada" },
                    { clave: 2704, nombre: "Proc. de Señales Digitales en TR L+", area: "aplicada" },
                    { clave: 2705, nombre: "Redes de Telecomunicaciones", area: "aplicada" },
                    { clave: 2706, nombre: "Transmisores y Receptores  L+", area: "aplicada" },
                    { clave: 1774, nombre: "Dispositivos de Microondas I L+", area: "aplicada" },
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 2813, nombre: "Sistemas de Radiocomunicaciones I", area: "aplicada" },
                    { clave: 9002, nombre: "Asignatura del Campo de Prof.", area: "aplicada" },
                    { clave: 2814, nombre: "Tecn. e Interconexión de Redes", area: "aplicada" },
                    { clave: 1875, nombre: "Sistemas de Comunicaciones Ópticas L+", area: "aplicada" },
                    { clave: 1874, nombre: "Dispositivos de Microondas II L+", area: "aplicada" },
                    { clave: 2080, nombre: "Recursos y Necesidades de México", area: "sociales" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 9003, nombre: "Asignatura del Campo de Prof.", area: "aplicada" },
                    { clave: 9004, nombre: "Asignatura del Campo de Prof.", area: "aplicada" },
                    { clave: 2962, nombre: "Regulación de las Telecomunicaciones", area: "aplicada" },
                    { clave: 2963, nombre: "Sistemas de Radiocomunicaciones II", area: "aplicada" },
                    { clave: 1974, nombre: "Redes Inalámbricas y Móviles", area: "aplicada" },
                    { clave: 1059, nombre: "Desarrollo Empresarial", area: "convenientes" },
                    { clave: 9001, nombre: "Optativa(s) de CSH", area: "sociales" }
                ]
            }
        ]
    },
    minas: {
        title: "Ingeniería de Minas y Metalurgia 2023",
        totalMaterias: 57,
        baseW: 650,
        boxW: 83,
        boxH: 60,
        xPositions: [35, 125, 215, 307, 400, 486, 575],
        yPositions: [100, 172, 245, 317, 390, 465, 537, 612, 684, 756],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 424, nombre: "Geología General L P", area: "ingenieria" },
                    { clave: 1131, nombre: "Intro. a la Ing. de Minas y Metalurgia", area: "convenientes" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" },
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" }
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 487, nombre: "Mineralogía L", area: "ingenieria" },
                    { clave: 1122, nombre: "Fundamentos de Programación L", area: "convenientes" },
                    { clave: 1125, nombre: "Química de Ciencias de la Tierra L+", area: "basica" }
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1330, nombre: "Fund. de Termo. y Electromagnetismo L+", area: "basica" },
                    { clave: 1137, nombre: "Petrología L", area: "ingenieria" },
                    { clave: 54, nombre: "Dibujo", area: "convenientes" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 1436, nombre: "Probabilidad", area: "basica" },
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 1228, nombre: "Mecánica", area: "basica" },
                    { clave: 1625, nombre: "Fisicoquímica", area: "ingenieria" },
                    { clave: 1067, nombre: "Geometría Descriptiva Aplicada", area: "convenientes" },
                    { clave: 9000, nombre: "Taller Optativo Sociohumanístico", area: "sociales" }
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 1569, nombre: "Estadística", area: "basica" },
                    { clave: 1457, nombre: "Métodos de Medición Minero Cart. P", area: "ingenieria" },
                    { clave: 1456, nombre: "Legislación Minera", area: "convenientes" },
                    { clave: 1455, nombre: "Análisis Químico L", area: "ingenieria" },
                    { clave: 1572, nombre: "Geología Estructural P", area: "ingenieria" },
                    { clave: 1413, nombre: "Introducción a la Economía", area: "sociales" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 1466, nombre: "Prospección y Exploración Minera", area: "aplicada" },
                    { clave: 1465, nombre: "Fundamentos para la Explot. de Minas P+", area: "aplicada" },
                    { clave: 1464, nombre: "Fundamentos de Metalurgia Extractiva", area: "aplicada" },
                    { clave: 1583, nombre: "Mecánica de Rocas", area: "ingenieria" },
                    { clave: 1441, nombre: "Mecánica de Fluidos", area: "ingenieria" },
                    { clave: 1055, nombre: "Lit. Hispanoamericana Contemp.", area: "sociales" }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 2702, nombre: "Mec. Aplicada y Proc. de Const.", area: "ingenieria" },
                    { clave: 2701, nombre: "Explotación de Minas Subterráneas P+", area: "aplicada" },
                    { clave: 2703, nombre: "Preparación y Concentración de Min. P+", area: "aplicada" },
                    { clave: 2088, nombre: "Geotecnia de Excavación", area: "aplicada" },
                    { clave: 1584, nombre: "Geoestadística", area: "aplicada" },
                    { clave: 9001, nombre: "Seminario Opt. Sociohumanístico", area: "sociales" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 2809, nombre: "Gestión Ambiental en Minería", area: "aplicada" },
                    { clave: 2808, nombre: "Explotación de Minas a Cielo Abierto P+", area: "aplicada" },
                    { clave: 2810, nombre: "Hidro y Pirometalurgia P+", area: "aplicada" },
                    { clave: 1939, nombre: "Instalaciones Minero-Metalúrgicas", area: "aplicada" },
                    { clave: 2807, nombre: "Admin. Aplicada a la Minería", area: "convenientes" },
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 2961, nombre: "Intro. al Diseño de Op. Mineras", area: "aplicada" },
                    { clave: 2960, nombre: "Diseño de Operaciones Metalúngicas", area: "aplicada" },
                    { clave: 9002, nombre: "Optativa", area: "aplicada" },
                    { clave: 9003, nombre: "Optativa", area: "aplicada" },
                    { clave: 2959, nombre: "Análisis y Eval. de Proy. de Inv.", area: "convenientes" }
                ]
            },
            {
                semestre: 10,
                materias: [
                    { clave: 2965, nombre: "Diseño de Operaciones Mineras", area: "aplicada" },
                    { clave: 2964, nombre: "Gestión de Seguridad e Higiene", area: "convenientes" },
                    { clave: 9004, nombre: "Optativa", area: "aplicada" },
                    { clave: 9005, nombre: "Optativa", area: "aplicada" },
                    { clave: 2080, nombre: "Recursos y Necesidades de México", area: "sociales" }
                ]
            }
        ]
    },
    petrolera: {
        title: "Ingeniería Petrolera 2023",
        totalMaterias: 57,
        baseW: 800,
        boxW: 85,
        boxH: 62,
        xPositions: [57, 147, 237, 332, 425, 512, 600],
        yPositions: [93, 165, 239, 313, 389, 463, 537, 611, 685, 759],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 1125, nombre: "Química de Ciencias de la Tierra L+", area: "basica" },
                    { clave: 54, nombre: "Dibujo", area: "convenientes" },
                    { clave: 1126, nombre: "Introducción a la Ing. Petrolera", area: "convenientes" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" },
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" }
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 1228, nombre: "Mecánica", area: "basica" },
                    { clave: 424, nombre: "Geología General L P", area: "ingenieria" },
                    { clave: 1122, nombre: "Fundamentos de Programación L", area: "convenientes" }
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1330, nombre: "Fund. de Termo. y Electromagnetismo L+", area: "basica" },
                    { clave: 1331, nombre: "Geología de Yacimientos de Fluidos P", area: "ingenieria" },
                    { clave: 2081, nombre: "Equipo y Herr. de Perf. de Pozos P+", area: "ingenieria" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 1436, nombre: "Probabilidad", area: "basica" },
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 1441, nombre: "Mecánica de Fluidos", area: "basica" },
                    { clave: 1442, nombre: "Propiedades de los Fluidos Petroleros L", area: "ingenieria" },
                    { clave: 1440, nombre: "Geología y Geoquímica del Petróleo P", area: "ingenieria" },
                    { clave: 1439, nombre: "Fluidos de Perforación L", area: "aplicada" }
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 1569, nombre: "Estadística", area: "basica" },
                    { clave: 1666, nombre: "Programación Avanzada", area: "convenientes" },
                    { clave: 1588, nombre: "Bombeo y Compresión de Hidrocarburos", area: "ingenieria" },
                    { clave: 1589, nombre: "Principio de Mecánica de Yacimientos", area: "aplicada" },
                    { clave: 1591, nombre: "Registros Geofísicos en Pozos", area: "aplicada" },
                    { clave: 1055, nombre: "Lit. Hispanoamericana Contemp.", area: "sociales" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 1068, nombre: "Ingeniería de Perf. de Pozos L P+", area: "aplicada" },
                    { clave: 1983, nombre: "Productividad de Pozos P+", area: "aplicada" },
                    { clave: 1982, nombre: "Flujo Multifásico en Tuberías", area: "aplicada" },
                    { clave: 1981, nombre: "Comportamiento de Yacimientos", area: "aplicada" },
                    { clave: 1980, nombre: "Caracterización Estática de Yac.", area: "aplicada" }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 1985, nombre: "Perforación No Convencional", area: "aplicada" },
                    { clave: 1986, nombre: "Recuperación Secundaria y Mejorada", area: "aplicada" },
                    { clave: 1987, nombre: "Sistemas Artificiales de Producción P+", area: "aplicada" },
                    { clave: 9001, nombre: "Optativa(s) de CSH", area: "sociales" },
                    { clave: 1984, nombre: "Caracterización Dinámica de Yac.", area: "aplicada" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 1989, nombre: "Terminación y Mantenimiento de Pozos L P+", area: "aplicada" },
                    { clave: 1090, nombre: "Simulación Matemática de Yacimientos L", area: "aplicada" },
                    { clave: 1988, nombre: "Ingeniería de Yacimientos de Gas", area: "aplicada" },
                    { clave: 9002, nombre: "Optativa", area: "aplicada" },
                    { clave: 1413, nombre: "Introducción a la Economía", area: "sociales" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 1990, nombre: "Admin. Integral de Yacimientos", area: "aplicada" },
                    { clave: 1992, nombre: "Economía de los Hidrocarburos", area: "convenientes" },
                    { clave: 1991, nombre: "Conducción y Manejo de Hidrocarburos P+", area: "aplicada" },
                    { clave: 1861, nombre: "Admin. de la Seg. Ind. y Prot. Amb.", area: "convenientes" },
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" },
                    { clave: 9003, nombre: "Optativa", area: "aplicada" }
                ]
            },
            {
                semestre: 10,
                materias: [
                    { clave: 1994, nombre: "Plan. y Eval. de Proy. Petroleros", area: "aplicada" },
                    { clave: 1995, nombre: "Proyectos Integrales Petroleros", area: "aplicada" },
                    { clave: 1993, nombre: "Legislación de la Industria Petrolera", area: "convenientes" },
                    { clave: 1116, nombre: "Temas Selectos de Ing. Petrolera", area: "aplicada" },
                    { clave: 2080, nombre: "Recursos y Necesidades de México", area: "sociales" },
                    { clave: 9004, nombre: "Optativa", area: "aplicada" }
                ]
            }
        ]
    },
    electrica: {
        title: "Ing. Eléctrica Electrónica 2023",
        totalMaterias: 54,
        baseW: 700,
        boxW: 85,
        boxH: 62,
        xPositions: [55, 148, 242, 338, 430, 522],
        yPositions: [93, 165, 239, 313, 389, 463, 537, 611, 687, 761],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 1123, nombre: "Química L+", area: "basica" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" },
                    { clave: 1122, nombre: "Fundamentos de Programación L", area: "convenientes" },
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" }
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 1228, nombre: "Mecánica", area: "basica" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" },
                    { clave: 1227, nombre: "Estructura de Datos y Algoritmos I L", area: "convenientes" }
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1437, nombre: "Termodinámica L+", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 9001, nombre: "Opt. de Competencias Profesionales", area: "convenientes" },
                    { clave: 1333, nombre: "Modelos de Programación Orientada a Obj. L", area: "convenientes" },
                    { clave: 9002, nombre: "Optativa(s) de CSH", area: "sociales" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 1436, nombre: "Probabilidad", area: "basica" },
                    { clave: 1414, nombre: "Electricidad y Magnetismo L+", area: "basica" },
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 1443, nombre: "Análisis de Sistemas y Señales L+", area: "ingenieria" },
                    { clave: 944, nombre: "Costos y Evaluación de Proyectos", area: "convenientes" }
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 1593, nombre: "Estadística para Ing. Eléctrica Elec.", area: "basica" },
                    { clave: 1780, nombre: "Acústica y Óptica L", area: "basica" },
                    { clave: 129, nombre: "Dinámica de Sistemas Físicos", area: "ingenieria" },
                    { clave: 1592, nombre: "Análisis de Circuitos Eléctricos L+", area: "ingenieria" },
                    { clave: 1594, nombre: "Física de Semiconductores", area: "ingenieria" },
                    { clave: 1624, nombre: "Energía e Impacto Ambiental", area: "ingenieria" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 1413, nombre: "Introducción a la Economía", area: "sociales" },
                    { clave: 879, nombre: "Teoría Electromagnética L+", area: "ingenieria" },
                    { clave: 1997, nombre: "Fundamentos de Control L+", area: "ingenieria" },
                    { clave: 1618, nombre: "Dispositivos y Circuitos Electrónicos L+", area: "ingenieria" },
                    { clave: 1998, nombre: "Máquinas Eléctricas I L+", area: "aplicada" }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 558, nombre: "Medición e Instrumentación L+", area: "ingenieria" },
                    { clave: 1617, nombre: "Diseño Digital L+", area: "ingenieria" },
                    { clave: 1999, nombre: "Sistemas de Comunicaciones Electrónicas L+", area: "aplicada" },
                    { clave: 1723, nombre: "Amplificadores Electrónicos L+", area: "aplicada" },
                    { clave: 1936, nombre: "Sistemas Eléctricos de Potencia I L+", area: "aplicada" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 422, nombre: "Automatización L+", area: "aplicada" },
                    { clave: 1937, nombre: "Microprocesadores y Microcontroladores L+", area: "aplicada" },
                    { clave: 2901, nombre: "Procesamiento Digital de Señales", area: "aplicada" },
                    { clave: 423, nombre: "Instalaciones Eléctricas", area: "aplicada" },
                    { clave: 1822, nombre: "Circuitos Integrados Analógicos L+", area: "aplicada" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 9003, nombre: "Asignatura del Campo de Prof.", area: "aplicada" },
                    { clave: 9004, nombre: "Asignatura del Campo de Prof.", area: "aplicada" },
                    { clave: 9005, nombre: "Asignatura del Campo de Prof.", area: "aplicada" },
                    { clave: 1016, nombre: "Subestaciones Eléctricas", area: "aplicada" },
                    { clave: 145, nombre: "Electrónica de Potencia", area: "aplicada" },
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" }
                ]
            },
            {
                semestre: 10,
                materias: [
                    { clave: 9006, nombre: "Asignatura del Campo de Prof.", area: "aplicada" },
                    { clave: 9007, nombre: "Asignatura del Campo de Prof.", area: "aplicada" },
                    { clave: 9008, nombre: "Asignatura del Campo de Prof.", area: "aplicada" },
                    { clave: 627, nombre: "Plantas Generadoras", area: "aplicada" },
                    { clave: 2080, nombre: "Recursos y Necesidades de México", area: "sociales" }
                ]
            }
        ]
    },
    mecanica: {
        title: "Ingeniería Mecánica 2023",
        totalMaterias: 56,
        baseW: 700,
        boxW: 88,
        boxH: 62,
        xPositions: [38, 132, 230, 324, 424, 517],
        yPositions: [93, 162, 232, 302, 372, 442, 512, 582, 652, 722],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 1123, nombre: "Química L+", area: "basica" },
                    { clave: 2211, nombre: "Física Experimental L", area: "basica" },
                    { clave: 2212, nombre: "Intro. a la Ing. Mecánica", area: "convenientes" },
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" }
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 1223, nombre: "Estática", area: "basica" },
                    { clave: 1122, nombre: "Fundamentos de Programación L", area: "convenientes" },
                    { clave: 1209, nombre: "Dibujo Mecánico e Industrial L", area: "convenientes" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" }
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1436, nombre: "Probabilidad", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 1322, nombre: "Cinemática y Dinámica", area: "basica" },
                    { clave: 1225, nombre: "Manufactura I L+", area: "ingenieria" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 1569, nombre: "Estadística", area: "basica" },
                    { clave: 1414, nombre: "Electricidad y Magnetismo L+", area: "basica" },
                    { clave: 2400, nombre: "Materiales I L+", area: "ingenieria", xIdx: 3 },
                    { clave: 1437, nombre: "Termodinámica L+", area: "basica", xIdx: 4 },
                    { clave: 9001, nombre: "Optativa de CSH", area: "sociales", xIdx: 5 }
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 1550, nombre: "Análisis de Circuitos L", area: "ingenieria" },
                    { clave: 1521, nombre: "Elementos de Mecánica del Medio Cont.", area: "ingenieria" },
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 2500, nombre: "Materiales II L+", area: "ingenieria" },
                    { clave: 901, nombre: "Termodinámica Aplicada", area: "ingenieria" },
                    { clave: 2501, nombre: "Sist. de Conv. de Energía Térmica", area: "ingenieria" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 1540, nombre: "Mecánica de Sólidos", area: "ingenieria", xIdx: 1 },
                    { clave: 508, nombre: "Modelado de Sistemas Físicos", area: "ingenieria", xIdx: 2 },
                    { clave: 2603, nombre: "Manufactura II L+", area: "ingenieria", xIdx: 3 },
                    { clave: 462, nombre: "Mecánica de Fluidos I L+", area: "ingenieria", xIdx: 4 },
                    { clave: 1413, nombre: "Introducción a la Economía", area: "sociales", xIdx: 5 }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 1691, nombre: "Electrónica Básica L", area: "ingenieria" },
                    { clave: 1659, nombre: "Mecanismos", area: "ingenieria" },
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" },
                    { clave: 1734, nombre: "Ingeniería Económica", area: "convenientes" },
                    { clave: 1756, nombre: "Mecánica de Fluidos II L+", area: "ingenieria" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 1782, nombre: "Diseño de Elementos de Máquinas", area: "ingenieria" },
                    { clave: 2806, nombre: "Dinámica de Maquinaria L+", area: "ingenieria" },
                    { clave: 1807, nombre: "Instrumentación y Control", area: "ingenieria" },
                    { clave: 1860, nombre: "Transferencia de Calor L+", area: "ingenieria" },
                    { clave: 2080, nombre: "Recursos y Necesidades de México", area: "sociales" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 9002, nombre: "Obligatoria de Elección 1", area: "aplicada" },
                    { clave: 9003, nombre: "Obligatoria de Elección 2", area: "aplicada" },
                    { clave: 9004, nombre: "Obligatoria de Elección 3", area: "aplicada" },
                    { clave: 9005, nombre: "Obligatoria de Elección 4", area: "aplicada" },
                    { clave: 9006, nombre: "Obligatoria de Elección 5", area: "aplicada" },
                    { clave: 9007, nombre: "Obligatoria de Elección 6", area: "aplicada" }
                ]
            },
            {
                semestre: 10,
                materias: [
                    { clave: 9008, nombre: "Obligatoria de Elección 7", area: "aplicada" },
                    { clave: 9009, nombre: "Obligatoria de Elección 8", area: "aplicada" },
                    { clave: 9010, nombre: "Obligatoria de Elección 9", area: "aplicada" },
                    { clave: 9011, nombre: "Obligatoria de Elección 10", area: "aplicada" },
                    { clave: 9012, nombre: "Obligatoria de Elección 11", area: "aplicada" },
                    { clave: 9013, nombre: "Obligatoria de Elección 12", area: "aplicada" }
                ]
            }
        ]
    },
    biomedicos: {
        title: "Ing. en Sistemas Biomédicos 2023",
        totalMaterias: 55,
        baseW: 700,
        boxW: 85,
        boxH: 60,
        xPositions: [38, 128, 222, 312, 410, 500],
        yPositions: [93, 161, 231, 301, 371, 441, 511, 581, 651, 719],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 1123, nombre: "Química L+", area: "basica" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" },
                    { clave: 1122, nombre: "Fundamentos de Programación L", area: "convenientes" },
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" }
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 1223, nombre: "Estática", area: "basica" },
                    { clave: 1225, nombre: "Manufactura I L+", area: "ingenieria" },
                    { clave: 1224, nombre: "Intro. a la Ing. en Sistemas Biomédicos L", area: "convenientes" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" }
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1322, nombre: "Cinemática y Dinámica", area: "basica" },
                    { clave: 1320, nombre: "Bioquímica", area: "biomedicos" },
                    { clave: 1734, nombre: "Ingeniería Económica", area: "ingenieria" },
                    { clave: 1209, nombre: "Dibujo Mecánico e Industrial L", area: "convenientes" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 1414, nombre: "Electricidad y Magnetismo L+", area: "basica" },
                    { clave: 1436, nombre: "Probabilidad", area: "basica" },
                    { clave: 1437, nombre: "Termodinámica L+", area: "basica" },
                    { clave: 1434, nombre: "Biología Celular y Tisular", area: "biomedicos" },
                    { clave: 9001, nombre: "Optativa de CSH", area: "sociales" }
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 1550, nombre: "Análisis de Circuitos L", area: "ingenieria" },
                    { clave: 1570, nombre: "Ingeniería de Materiales L+", area: "ingenieria" },
                    { clave: 1569, nombre: "Estadística", area: "basica" },
                    { clave: 9002, nombre: "Obligatoria de Ciencias Básicas", area: "basica" },
                    { clave: 1571, nombre: "Intro. a la Anatomía y Fisiología I", area: "biomedicos" },
                    { clave: 9003, nombre: "Optativa de CSH", area: "sociales" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 1691, nombre: "Electrónica Básica L", area: "ingenieria" },
                    { clave: 192, nombre: "Estudio del Trabajo L", area: "ingenieria" },
                    { clave: 1540, nombre: "Mecánica de Sólidos", area: "ingenieria" },
                    { clave: 9004, nombre: "Obligatoria de Ciencias de la ISBM", area: "ingenieria" },
                    { clave: 1693, nombre: "Intro. a la Anatomía y Fisiología II L", area: "biomedicos" },
                    { clave: 9005, nombre: "Optativa de CSH", area: "sociales" }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 1807, nombre: "Instrumentación y Control", area: "ingenieria" },
                    { clave: 1779, nombre: "Psicología Médica", area: "biomedicos" },
                    { clave: 1778, nombre: "Mecánica del Cuerpo Humano L", area: "biomedicos" },
                    { clave: 9006, nombre: "Obligatoria de Elección ISBM 1", area: "ingenieria" },
                    { clave: 9007, nombre: "Obligatoria de Elección ISBM 2", area: "ingenieria" },
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 1895, nombre: "Aspectos Legales en Org. Médicas", area: "biomedicos" },
                    { clave: 1896, nombre: "Instalaciones Hospitalarias", area: "biomedicos" },
                    { clave: 9008, nombre: "Obligatoria de Elección ISBM 3", area: "ingenieria" },
                    { clave: 9009, nombre: "Obligatoria de Elección ISBM 4", area: "ingenieria" },
                    { clave: 9010, nombre: "Optativa de Ciencias de la Ing.", area: "ingenieria" },
                    { clave: 9011, nombre: "Optativa de Ciencias de la Ing.", area: "ingenieria" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 1976, nombre: "Estancia P", area: "aplicada" }
                ]
            },
            {
                semestre: 10,
                materias: [
                    { clave: 9012, nombre: "Optativa Aplicada 1", area: "aplicada" },
                    { clave: 9013, nombre: "Optativa Aplicada 2", area: "aplicada" },
                    { clave: 9014, nombre: "Optativa Aplicada 3", area: "aplicada" },
                    { clave: 9015, nombre: "Optativa Aplicada 4", area: "aplicada" },
                    { clave: 9016, nombre: "Optativa del Área Médica Biológica", area: "biomedicos" },
                    { clave: 2080, nombre: "Recursos y Necesidades de México", area: "sociales" }
                ]
            }
        ]
    },
    mecatronica: {
        title: "Ingeniería Mecatrónica 2023",
        totalMaterias: 56,
        baseW: 700,
        boxW: 85,
        boxH: 60,
        xPositions: [38, 132, 229, 322, 422, 515],
        yPositions: [93, 162, 232, 302, 372, 442, 512, 582, 652, 722],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 1123, nombre: "Química L+", area: "basica" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" },
                    { clave: 1122, nombre: "Fundamentos de Programación L", area: "convenientes" },
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" }
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 1223, nombre: "Estática", area: "basica" },
                    { clave: 2211, nombre: "Física Experimental L", area: "basica" },
                    { clave: 1209, nombre: "Dibujo Mecánico e Industrial L", area: "convenientes" }
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1436, nombre: "Probabilidad", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 1322, nombre: "Cinemática y Dinámica", area: "basica" },
                    { clave: 1225, nombre: "Manufactura I L+", area: "ingenieria" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 1569, nombre: "Estadística", area: "basica" },
                    { clave: 1414, nombre: "Electricidad y Magnetismo L+", area: "basica" },
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 1424, nombre: "Matemáticas Avanzadas", area: "basica" },
                    { clave: 1437, nombre: "Termodinámica L+", area: "basica" },
                    { clave: 9001, nombre: "Taller Sociohumanístico", area: "sociales" }
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 1550, nombre: "Análisis de Circuitos L", area: "ingenieria" },
                    { clave: 1570, nombre: "Ingeniería de Materiales L+", area: "ingenieria" },
                    { clave: 1540, nombre: "Mecánica de Sólidos", area: "ingenieria" },
                    { clave: 1472, nombre: "Técnicas de Programación L", area: "ingenieria" },
                    { clave: 1409, nombre: "Termofluidos L+", area: "ingenieria" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 1691, nombre: "Electrónica Básica L", area: "ingenieria" },
                    { clave: 507, nombre: "Ingeniería de Manufactura L+", area: "ingenieria" },
                    { clave: 1659, nombre: "Mecanismos", area: "ingenieria" },
                    { clave: 1964, nombre: "Temas Selectos de Programación I", area: "ingenieria" },
                    { clave: 508, nombre: "Modelado de Sistemas Físicos", area: "ingenieria" },
                    { clave: 9009, nombre: "Optativa de CSH", area: "sociales" }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 1996, nombre: "Circuitos Digitales L", area: "ingenieria" },
                    { clave: 1973, nombre: "Sistemas Electrónicos Lineales", area: "ingenieria" },
                    { clave: 1782, nombre: "Diseño de Elementos de Máquinas", area: "ingenieria" },
                    { clave: 1734, nombre: "Ingeniería Económica", area: "convenientes" },
                    { clave: 1413, nombre: "Introducción a la Economía", area: "sociales" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 549, nombre: "Máquinas Eléctricas L", area: "aplicada" },
                    { clave: 510, nombre: "Instrumentación", area: "ingenieria" },
                    { clave: 9002, nombre: "Asignatura Optativa", area: "aplicada" },
                    { clave: 1059, nombre: "Desarrollo Empresarial P", area: "convenientes" },
                    { clave: 551, nombre: "Control Automático", area: "aplicada" },
                    { clave: 9003, nombre: "Optativa de CSH", area: "sociales" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 563, nombre: "Diseño Mecatrónico L", area: "aplicada" },
                    { clave: 572, nombre: "Automatización Industrial L", area: "aplicada" },
                    { clave: 972, nombre: "Diseño y Manufactura asist. por Comp. L", area: "aplicada" }, // NO ES L+
                    { clave: 2135, nombre: "Robótica L", area: "aplicada" },
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" }
                ]
            },
            {
                semestre: 10,
                materias: [
                    { clave: 9004, nombre: "Asignatura Optativa", area: "aplicada" },
                    { clave: 9005, nombre: "Asignatura Optativa", area: "aplicada" },
                    { clave: 9006, nombre: "Asignatura Optativa", area: "aplicada" },
                    { clave: 9007, nombre: "Asignatura Optativa", area: "aplicada" },
                    { clave: 9008, nombre: "Asignatura Optativa", area: "aplicada" },
                    { clave: 2080, nombre: "Recursos y Necesidades de México", area: "sociales" }
                ]
            }
        ]
    },
    industrial: {
        title: "Ingeniería Industrial 2023", //SIN NUMEROS EN IMAGEN, PERO VERIFICADOS A MANO
        totalMaterias: 59,
        baseW: 750,
        boxW: 82,
        boxH: 60,
        xPositions: [46, 132, 220, 308, 396, 483, 568],
        yPositions: [113, 182, 255, 325, 398, 469, 541, 611, 683, 754],
        data: [
            {
                semestre: 1,
                materias: [
                    { clave: 1120, nombre: "Álgebra", area: "basica" },
                    { clave: 1121, nombre: "Cálculo y Geometría Analítica", area: "basica" },
                    { clave: 1122, nombre: "Fundamentos de Programación L", area: "convenientes" },
                    { clave: 1129, nombre: "Ing. Industrial y Productividad", area: "convenientes" },
                    { clave: 1124, nombre: "Redacción y Exposición de Temas", area: "sociales" },
                    { clave: 8000, nombre: "Igualdad de Género en Ingeniería", area: "sociales" }
                ]
            },
            {
                semestre: 2,
                materias: [
                    { clave: 1220, nombre: "Álgebra Lineal", area: "basica" },
                    { clave: 1221, nombre: "Cálculo Integral", area: "basica" },
                    { clave: 1223, nombre: "Estática", area: "basica" },
                    { clave: 3020, nombre: "Creatividad e Innovación P", area: "convenientes" },
                    { clave: 1123, nombre: "Química L+", area: "basica" },
                    { clave: 1222, nombre: "Cultura y Comunicación", area: "sociales" }
                ]
            },
            {
                semestre: 3,
                materias: [
                    { clave: 1325, nombre: "Ecuaciones Diferenciales", area: "basica" },
                    { clave: 1321, nombre: "Cálculo Vectorial", area: "basica" },
                    { clave: 1322, nombre: "Cinemática y Dinámica", area: "basica" },
                    { clave: 1540, nombre: "Mecánica de Sólidos", area: "ingenieria" },
                    { clave: 1209, nombre: "Dibujo Mecánico e Industrial L", area: "convenientes" },
                    { clave: 9001, nombre: "Optativa de Ciencias Sociales e Ind.", area: "sociales" }
                ]
            },
            {
                semestre: 4,
                materias: [
                    { clave: 1436, nombre: "Probabilidad", area: "basica" },
                    { clave: 1433, nombre: "Análisis Numérico", area: "basica" },
                    { clave: 1437, nombre: "Termodinámica L+", area: "basica" },
                    { clave: 192, nombre: "Estudio del Trabajo L", area: "ingenieria" },
                    { clave: 1570, nombre: "Ingeniería de Materiales L+", area: "ingenieria" }
                ]
            },
            {
                semestre: 5,
                materias: [
                    { clave: 1569, nombre: "Estadística", area: "basica" },
                    { clave: 1414, nombre: "Electricidad y Magnetismo L+", area: "basica" },
                    { clave: 1409, nombre: "Termofluidos L+", area: "ingenieria" },
                    { clave: 3021, nombre: "Metodologías para la Planeación P", area: "convenientes" },
                    { clave: 1225, nombre: "Manufactura I L+", area: "ingenieria" },
                    { clave: 1413, nombre: "Introducción a la Economía", area: "sociales" }
                ]
            },
            {
                semestre: 6,
                materias: [
                    { clave: 1784, nombre: "Estadística Aplicada", area: "ingenieria" },
                    { clave: 1550, nombre: "Análisis de Circuitos L", area: "ingenieria" },
                    { clave: 143, nombre: "Diseño de Sistemas Productivos", area: "aplicada" },
                    { clave: 507, nombre: "Ingeniería de Manufactura L+", area: "ingenieria" },
                    { clave: 2602, nombre: "Contabilidad Financiera y Costos", area: "convenientes" },
                    { clave: 1407, nombre: "Optativa de CSH", area: "sociales" }
                ]
            },
            {
                semestre: 7,
                materias: [
                    { clave: 1691, nombre: "Electrónica Básica L", area: "ingenieria" },
                    { clave: 339, nombre: "Investigación de Operaciones I", area: "ingenieria" },
                    { clave: 1734, nombre: "Ingeniería Económica", area: "ingenieria" },
                    { clave: 619, nombre: "Planeación y Control de la Prod. L", area: "ingenieria" },
                    { clave: 9002, nombre: "Optativa", area: "aplicada" },
                    { clave: 1745, nombre: "Relaciones Laborales y Org.", area: "convenientes" }
                ]
            },
            {
                semestre: 8,
                materias: [
                    { clave: 2805, nombre: "Instalaciones Industriales", area: "ingenieria" },
                    { clave: 1747, nombre: "Investigación de Operaciones II", area: "ingenieria" },
                    { clave: 1955, nombre: "Evaluación de Proy. de Inversión", area: "ingenieria" },
                    { clave: 2804, nombre: "Diseño de la Cadena de Suministros", area: "ingenieria" },
                    { clave: 1918, nombre: "Procesos Industriales", area: "ingenieria" },
                    { clave: 1052, nombre: "Ética Profesional", area: "sociales" }
                ]
            },
            {
                semestre: 9,
                materias: [
                    { clave: 572, nombre: "Automatización Industrial L", area: "ingenieria" },
                    { clave: 946, nombre: "Calidad", area: "aplicada" },
                    { clave: 2137, nombre: "Sistemas de Mejoramiento Ambiental", area: "aplicada" },
                    { clave: 2917, nombre: "Prácticas Prof. para Ing. Industrial P+", area: "aplicada" },
                    { clave: 9003, nombre: "Optativa", area: "aplicada" }
                ]
            },
            {
                semestre: 10,
                materias: [
                    { clave: 2921, nombre: "Simulación L", area: "ingenieria" },
                    { clave: 9004, nombre: "Optativa", area: "aplicada" },
                    { clave: 9005, nombre: "Optativa", area: "aplicada" },
                    { clave: 9006, nombre: "Optativa", area: "aplicada" },
                    { clave: 2080, nombre: "Recursos y Necesidades de México", area: "sociales" },
                    { clave: 2919, nombre: "Análisis y Mejora de Procesos P", area: "aplicada" },
                    { clave: 2920, nombre: "Dirección de Proyectos P", area: "aplicada" }
                ]
            }
        ]
    }
};
