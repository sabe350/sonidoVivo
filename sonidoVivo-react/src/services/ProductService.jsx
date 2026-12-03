import axios from "axios";

const BASE_URL='/api/products';

const api = axios.create();

console.log("CARGADO ProductService nuevo");

api.interceptors.request.use(config => {
    const token = localStorage.getItem("token");
    console.log("INTERCEPTOR", config.method, config.url, "hay token:", !!token);
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    console.log("Authorization agregado:", !!config.headers.Authorization);
    return config;
});

class ProductService{
    getAllProducts(){
        return api.get(BASE_URL);
    }

    getProductsById(id){
        return api.get(`${BASE_URL}/${id}`);
    }

    createProducts(products){
        return api.post(BASE_URL, products);
    }

    updateProducts(id, products){
        return api.put(`${BASE_URL}/${id}`, products);
    }

    deleteProducts(id){
        return api.delete(`${BASE_URL}/${id}`);
    }
}

export default new ProductService();