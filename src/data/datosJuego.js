const habilidades = [

{

id: 1,

nombre: 'Espadazo',

descripcion: 'Un ataque poderoso con la espada.',

incremento_ataque: 10,

incremento_defensa: 0,

incremento_estamina: -5,

},

{

id: 2,

nombre: 'Escudo de Hierro',

descripcion: 'Aumenta la defensa del guerrero.',

incremento_ataque: 0,

incremento_defensa: 15,

incremento_estamina: -3,

},

{

id: 3,

nombre: 'Frio feroz',

descripcion: 'Realentiza el enemigo 20 segundos',

incremento_ataque: 10,

incremento_defensa: 0,

incremento_estamina: 3,

},

{

id: 4,

nombre: 'Pitufo',

descripcion: 'Te vuelves pequeño',

incremento_ataque: -6,

incremento_defensa: 4,

incremento_estamina: 30,

},

{

id: 5,

nombre: 'Piel Acida',

descripcion: 'El tacto hace daño',

incremento_ataque: 20,

incremento_defensa: 10,

incremento_estamina: 0,

},

{

id: 6,

nombre: 'Piel de hierro',

descripcion: 'Te vuelves invencible por 10 segundos',

incremento_ataque: 0,

incremento_defensa: 100,

incremento_estamina: -1,

},

];


const personajes = [

{

id: 1,

nombre: 'Gagh-Ar',

tipo: 'guerrero',

descripcion: 'Un valiente luchador con gran fuerza física.',

ataque: 80, defensa: 70, estamina: 60,

habilidades: [1, 2],

},

{

id: 2,

nombre: 'Elyra',

tipo: 'maga',

descripcion: 'Hechicera con gran dominio de la energía mágica.',

ataque: 65, defensa: 40, estamina: 90,

habilidades: [2],

},

{
id: 3,
nombre: 'Drakar',
tipo: 'guerrero',
descripcion: 'Veterano de guerra con fuerza brutal y resistencia legendaria.',
ataque: 85, defensa: 70, estamina: 60,
habilidades: [1, 2],
},

{
id: 4,
nombre: 'Sylpha',
tipo: 'arquera',
descripcion: 'Arquera élfica que controla el viento para atacar desde la distancia.',
ataque: 75, defensa: 35, estamina: 80,
habilidades: [3, 4],
},

{
id: 5,
nombre: 'Morvok',
tipo: 'brujo',
descripcion: 'Manipula energías oscuras y drena la vitalidad de sus enemigos.',
ataque: 70, defensa: 45, estamina: 85,
habilidades: [5, 4],
},

{
id: 6,
nombre: 'Grum',
tipo: 'tanque',
descripcion: 'Gigante lento pero casi imposible de derribar.',
ataque: 40, defensa: 95, estamina: 100,
habilidades: [2, 6],
},

];


module.exports = { personajes, habilidades };