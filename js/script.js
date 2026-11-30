// ============ ESTADO Y REFERENCIAS DEL DOM (YA LISTO PARA CENTRARNOS EN ASINCRONÍA) ============
const STORAGE_KEY = "pokedex"
let miEquipo = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
let pokemonActual = null

const formBuscar = document.getElementById("form-buscar")
const inputPokemon = document.getElementById("input-pokemon")
const btnBuscar = document.getElementById("btn-buscar")
const estadoApiEl = document.getElementById("estado-api")
const visorPokemonEl = document.getElementById("visor-pokemon")

const estadoCapturaEl = document.getElementById("estado-captura")
const gridEquipoEl = document.getElementById("grid-equipo")
const contadorEquipoEl = document.getElementById("contador-equipo")
const btnVaciar = document.getElementById("btn-vaciar")
