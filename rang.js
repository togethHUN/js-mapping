

const versenyzok = ["Lali", "Mari", "Timi", "Gabi"]


const ranglista = versenyzok.map((versenyzo, index) => `${index + 1}. ${versenyzo}`)

ranglista.forEach(e => console.log(e))