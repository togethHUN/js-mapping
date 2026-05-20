

const products = [
    {name: "cipő", price: 5},
    {name: "póló", price: 2}
]


const discount = products.map(prod => {
    return {
        ...prod,
        discount: prod.price * 0.9
    }
})

discount.forEach(e=>console.log(e))

