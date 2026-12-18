const express = require('express');

const app = express();
const PORT = 3005;

// Middleware
app.use(express.json());

// store products in memory
let products = [];
let nextId = 1;

//Create a new product
app.post('/products', (req, res) => {
  const { productName, productCode, Description, brand, category, size, colour,quantity,price, status } = req.body;
  const newProduct = { id: nextId++, productName, productCode, Description, brand, category, size, colour,quantity,price, status };
  
  
  products.push(newProduct);
  res.status(201).json({
    message: 'Product created successfully',
    product: newProduct
  });
});

//Get all products
app.get('/products', (req,res) => {
    res.status(200).json({
        message: 'All products retrieved',
        products: products
    })
})

//Get a product by id
app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({
      message: 'Product not found'
    });
  }

  res.status(200).json({
    message: 'Product retrieved successfully',
    product: product
  });
});

//Update a product by id
app.put('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);
    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }
    const { productName, productCode, Description, brand, category, size, colour,quantity,price, status } = req.body;
    if ((productName !== undefined) && (typeof productName !=='string'|| productName.trim())) {
        return res.status(400).json({
            message: 'Invalid product name'
        });
    }
    if ((productCode !== undefined) && (typeof productCode !=='string'|| productCode.trim())) {
        return res.status(400).json({
            message: 'Invalid product code'
        });
    }
    if ((Description !== undefined) && (typeof Description !=='string'|| Description.trim())) {
        return res.status(400).json({
            message: 'Invalid description'
        });
    }
    if ((brand !== undefined) && (typeof brand !=='string'|| brand.trim())) {
        return res.status(400).json({
            message: 'Invalid brand'
        });
    }

    res.status(200).json({
        message: 'Product updated successfully',
        product: product
    });
});

//Delete a product by id
app.delete('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    products.splice(productIndex, 1);
    res.status(200).json({
        message: 'Product deleted successfully'
    });
});

app.listen(PORT, () => {
    console.log('Server is running on port ' + PORT);
});