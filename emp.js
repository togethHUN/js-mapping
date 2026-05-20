
const emps = [
    {id: 1, name: "Erős István", city: "Szeged", salary: 395},
    {id: 2, name: "Lator Ferenc", city: "Pécs", salary: 394},
    {id: 3, name: "Gizda Lajos", city: "Pécs", salary: 392},
    {id: 4, name: "Lőn Irén", city: "Pécs", salary: 395},
    {id: 5, name: "Por Ádám", city: "Szeged", salary: 397}
]



const names = emps.map(emp => emp.name)
names.forEach(e => console.log(e))