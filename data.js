const DB = {
    init: function() {
        // Inicializar Productos si no existen
        if (!localStorage.getItem('products')) {
            const products = [
                { id: 1, nombre: 'Conjunto Lencería Encaje', precio: 45.00, imagen: 'https://images.unsplash.com/photo-1596483152376-f8a6e7a233b0?w=500', categoria: 'Lencería', tallas: 'S,M,L', stock: 50 },
                { id: 2, nombre: 'Brasier Push-Up', precio: 30.00, imagen: 'https://images.unsplash.com/photo-1620799140408-ed5341cd2431?w=500', categoria: 'Lencería', tallas: '32B,34B,36B', stock: 50 },
                { id: 3, nombre: 'Panties Algodón (Pack x3)', precio: 20.00, imagen: 'https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=500', categoria: 'Lencería', tallas: 'S,M,L', stock: 50 },
                { id: 4, nombre: 'Camisa Oxford Hombre', precio: 45.00, imagen: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500', categoria: 'Caballeros', tallas: 'S,M,L,XL', stock: 60 },
                { id: 5, nombre: 'Vestido de Gala Mujer', precio: 95.00, imagen: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500', categoria: 'Damas', tallas: 'S,M,L', stock: 10 },
                { id: 6, nombre: 'Franelas 100% Algodón', precio: 25.00, imagen: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500,https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500', categoria: 'Caballeros', tallas: 'S,M,L,XL', stock: 100, descripcion: 'Franelas de algodón premium. Colores disponibles.' }
            ];
            localStorage.setItem('products', JSON.stringify(products));
        }

        // Inicializar Usuarios (Admin por defecto)
        if (!localStorage.getItem('users')) {
            const users = [
                { cedula: '0000', password: 'admin', nombre: 'Administrador', rol: 'admin' }
            ];
            localStorage.setItem('users', JSON.stringify(users));
        }
    },

    getProducts: () => JSON.parse(localStorage.getItem('products') || '[]'),
    
    saveProduct: (product) => {
        let products = DB.getProducts();
        if (product.id) {
            const index = products.findIndex(p => p.id == product.id);
            if (index !== -1) products[index] = product;
        } else {
            product.id = Date.now();
            products.push(product);
        }
        localStorage.setItem('products', JSON.stringify(products));
    },

    deleteProduct: (id) => {
        let products = DB.getProducts().filter(p => p.id != id);
        localStorage.setItem('products', JSON.stringify(products));
    },

    login: (cedula, password) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.cedula === cedula && u.password === password);
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            return user;
        }
        return null;
    },

    register: (user) => {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        if (users.find(u => u.cedula === user.cedula)) return false;
        user.rol = 'cliente';
        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
        return true;
    },

    getCurrentUser: () => JSON.parse(localStorage.getItem('currentUser')),
    logout: () => localStorage.removeItem('currentUser')
};

DB.init();