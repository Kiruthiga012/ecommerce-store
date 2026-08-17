const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

const products = [];

const productData = [
    {
        name: "iPhone 16 Pro",
        brand: "Apple",
        category: "Mobiles",
        price: 129999
    },
    {
        name: "Samsung Galaxy S25 Ultra",
        brand: "Samsung",
        category: "Mobiles",
        price: 119999
    },
    {
        name: "Google Pixel 10",
        brand: "Google",
        category: "Mobiles",
        price: 89999
    },
    {
        name: "MacBook Pro M4",
        brand: "Apple",
        category: "Laptops",
        price: 199999
    },
    {
        name: "Dell XPS 15",
        brand: "Dell",
        category: "Laptops",
        price: 149999
    },
    {
        name: "HP Spectre x360",
        brand: "HP",
        category: "Laptops",
        price: 139999
    },
    {
        name: "Sony WH-1000XM5",
        brand: "Sony",
        category: "Audio",
        price: 29999
    },
    {
        name: "AirPods Pro 3",
        brand: "Apple",
        category: "Audio",
        price: 24999
    },
    {
        name: "JBL Flip 7 Speaker",
        brand: "JBL",
        category: "Audio",
        price: 12999
    },
    {
        name: "Apple Watch Ultra",
        brand: "Apple",
        category: "Wearables",
        price: 89999
    },
    {
        name: "Samsung Galaxy Watch",
        brand: "Samsung",
        category: "Wearables",
        price: 34999
    },
    {
        name: "Nike Running Shoes",
        brand: "Nike",
        category: "Fashion",
        price: 8999
    },
    {
        name: "Adidas Sports Shoes",
        brand: "Adidas",
        category: "Fashion",
        price: 6999
    },
    {
        name: "Leather Backpack",
        brand: "Urban",
        category: "Accessories",
        price: 4999
    },
    {
        name: "Gaming Keyboard RGB",
        brand: "Logitech",
        category: "Gaming",
        price: 5999
    },
    {
        name: "Gaming Mouse Pro",
        brand: "Logitech",
        category: "Gaming",
        price: 2999
    }
];


// Generate 100 products automatically

for(let i = 1; i <= 100; i++){

    let item = productData[i % productData.length];

    products.push({

        name: item.name + " " + i,

        brand: item.brand,

        category: item.category,

        description:
        `${item.name} with premium quality and advanced features.`,

        price: item.price,

        discount: Math.floor(Math.random()*30)+5,

        stock: Math.floor(Math.random()*50)+10,

        rating: (Math.random()*1.5 + 3.5).toFixed(1),

        reviews: Math.floor(Math.random()*500)+20,

        images:[
            `https://images.unsplash.com/photo-${1500000000000+i}`
        ],

        featured: i <= 20

    });

}



mongoose.connect(process.env.MONGO_URI)
.then(async()=>{

    await Product.deleteMany();

    await Product.insertMany(products);

    console.log("100 Products Added Successfully");

    process.exit();

})
.catch((error)=>{

    console.log(error);

});