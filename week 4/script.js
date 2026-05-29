/**
 * Variables declaration
 */
const btn = document.getElementById("btn");
const list = document.getElementById("list");
const message = document.getElementById("message");

const productInput = document.getElementById("product");
const priceInput = document.getElementById("price");
const descriptionInput = document.getElementById("description");

const urlApi = "http://localhost:3000/products";
const storage = "products";

/**
 * LocalStorage helpers
 */
function saveProductsToLocalStorage(products) {
    localStorage.setItem(storage, JSON.stringify(products));
}

function getProductsFromLocalStorage() {
    const getProducts = localStorage.getItem(storage);

    if (!getProducts) {
        return [];
    }

    return JSON.parse(getProducts);
}

function addProductToLocalStorage(product) {
    const addProducts = getProductsFromLocalStorage();

    addProducts.push(product);
    saveProductsToLocalStorage(addProducts);
}

function deleteProductFromLocalStorage(id) {
    const deleteProducts = getProductsFromLocalStorage();
    const filteredProducts = deleteProducts.filter(product => product.id !== id);

    saveProductsToLocalStorage(filteredProducts);
}

/**
 * Load products at the start
 */
document.addEventListener("DOMContentLoaded", () => {
    console.log("🔌 Evento: DOMContentLoaded - Iniciando la aplicación...");
    getProducts(urlApi);
});

/**
 * Added event to the button to make all the validations
 */
btn.addEventListener("click", async (e) => {
    e.preventDefault();
    console.log("🔘 Evento: Click en el botón 'Agregar Producto'");

    const inputProduct = productInput.value.trim();
    const inputPrice = priceInput.value.trim();
    const inputDescripcion = descriptionInput.value.trim();

    if (!inputProduct || !inputPrice || !inputDescripcion) {
        console.warn("⚠️ Validación fallida: Hay campos vacíos");
        message.textContent = "Please fill this field";
        message.style.color = "red";
        return;
    }

    if (isNaN(Number(inputPrice))) {
        console.warn("⚠️ Validación fallida: El precio no es un número válido:", inputPrice);
        message.textContent = "Please enter a valid number value";
        message.style.color = "red";
        return;
    }

    const nuevoProducto = {
        product_name: inputProduct,
        product_price: inputPrice,
        description: inputDescripcion
    };

    try {
        console.log("🚀 Enviando petición POST a la API con datos:", nuevoProducto);
        const res = await axios.post(urlApi, nuevoProducto);

        console.log("✅ Petición POST exitosa. Servidor respondió con:", res.data);

        message.textContent = "Product added successfully";
        message.style.color = "green";

        /**
         * Save new product in localStorage*/
        addProductToLocalStorage(res.data);
        console.log("💾 Producto guardado en LocalStorage");

        /**
         * Render the new product*/
        renderHTML(res.data);
        console.log("🖥️ Producto renderizado en la interfaz de usuario");

        productInput.value = "";
        priceInput.value = "";
        descriptionInput.value = "";

    } catch (error) {
        console.error("❌ Error en el evento POST: No se pudo guardar el producto", error);

        message.textContent = "Error";
        message.style.color = "red";
    }
});

async function getProducts(url) {
    try {
        console.log(`🌐 Obteniendo productos desde la API (${url})...`);
        const res = await axios.get(url);

        console.log("✅ Petición GET exitosa. Datos recibidos:", res.data);

        /**
         * Clean list before rendering*/
        list.innerHTML = "";

        /**
         * Save API products in localStorage*/
        saveProductsToLocalStorage(res.data);
        console.log("💾 Lista de productos sincronizada en LocalStorage");

        /**
         * Render API products  */
        res.data.forEach(item => renderHTML(item));
        console.log(`🖥️ Se renderizaron ${res.data.length} productos desde la API`);

    } catch (error) {
        console.error("❌ Error en la petición GET: 'Yaper eso no cargo'", error);

        /**
         * If API fails, load products from localStorage */
        console.log("🔄 Intentando cargar productos desde LocalStorage debido al fallo de la API...");
        const localProducts = getProductsFromLocalStorage();

        list.innerHTML = "";

        if (localProducts.length > 0) {
            localProducts.forEach(item => renderHTML(item));
            console.log(`🖥️ Se renderizaron ${localProducts.length} productos desde el respaldo de LocalStorage`);

            message.textContent = "Products loaded from localstorage";
            message.style.color = "orange";
        } else {
            console.warn("⚠️ No hay productos guardados ni en la API ni en LocalStorage");
            const errorMsg = document.createElement("li");
            errorMsg.textContent = "Error, loading products";
            list.appendChild(errorMsg);
        }
    }
}

function renderHTML(item) {
    const newElement = document.createElement("li");
    const btnDelete = document.createElement("button");

    btnDelete.textContent = "delete";

    newElement.innerHTML = `
        <br> Product: ${item.product_name} <br>  
        Price: ${item.product_price} <br> 
        Description: ${item.description}
    `;

    btnDelete.addEventListener("click", async () => {
        console.log(`🗑️ Evento: Click en 'delete' para el producto con ID: ${item.id}`);
        try {
            console.log(`🚀 Enviando petición DELETE para la URL: ${urlApi}/${item.id}`);
            await axios.delete(`${urlApi}/${item.id}`);

            console.log("✅ Petición DELETE exitosa en el servidor");

            /**
             * Delete from localStorage */     
            deleteProductFromLocalStorage(item.id);
            console.log(`💾 Producto con ID ${item.id} eliminado de LocalStorage`);

            /**
             * Delete from HTML   */
            newElement.remove();
            console.log("🖥️ Elemento eliminado de la interfaz de usuario");

            message.textContent = "Product deleted successfully";
            message.style.color = "green";

        } catch (error) {
            console.error("❌ Error en el evento DELETE: No se pudo eliminar el elemento", error);

            message.textContent = "Error, deleting the element";
            message.style.color = "red";
        }
    });

    newElement.appendChild(btnDelete);
    list.appendChild(newElement);
}