// Inicializar Iconos
        lucide.createIcons();

        // Estado del Carrito
        let cart = [];
        let modalProduct = null;

        /* --- INTEGRACIÓN SUPABASE (Simulada) --- 
           Para usar Supabase real:
           1. Importa la librería: <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js"><\/script>
           2. Configura: const supabase = supabase.createClient('URL', 'KEY');
           3. Reemplaza los datos estáticos con: 
              let { data: products, error } = await supabase.from('products').select('*')
        */

        // Funciones del Carrito
        function toggleCart() {
            const sidebar = document.getElementById('cart-sidebar');
            const content = document.getElementById('cart-content');
            
            if (sidebar.classList.contains('hidden')) {
                sidebar.classList.remove('hidden');
                // Pequeño delay para la animación
                setTimeout(() => {
                    content.classList.remove('translate-x-full');
                }, 10);
            } else {
                content.classList.add('translate-x-full');
                setTimeout(() => {
                    sidebar.classList.add('hidden');
                }, 300);
            }
        }

        function addToCart(id, title, price, image) {
            // Verificar si ya existe
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, title, price, image, quantity: 1 });
            }
            
            updateCartUI();
            toggleCart(); // Abrir carrito al añadir
        }

        function removeFromCart(id) {
            cart = cart.filter(item => item.id !== id);
            updateCartUI();
        }

        function updateCartUI() {
            const container = document.getElementById('cart-items');
            const totalEl = document.getElementById('cart-total');
            const countEl = document.getElementById('cart-count');
            
            // Actualizar contador del header
            const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
            countEl.innerText = totalItems;
            countEl.classList.toggle('hidden', totalItems === 0);

            // Renderizar items
            container.innerHTML = '';
            let totalPrice = 0;

            if (cart.length === 0) {
                container.innerHTML = '<div class="text-center text-gray-400 mt-10">El carrito está vacío</div>';
            } else {
                cart.forEach(item => {
                    totalPrice += item.price * item.quantity;
                    const div = document.createElement('div');
                    div.className = 'flex gap-4 items-center bg-gray-50 p-3 rounded-lg';
                    div.innerHTML = `
                        <img src="${item.image}" class="w-16 h-16 object-cover rounded bg-gray-200">
                        <div class="flex-1">
                            <h4 class="text-sm font-bold uppercase line-clamp-1">${item.title}</h4>
                            <p class="text-xs text-gray-500">$${item.price.toLocaleString()} x ${item.quantity}</p>
                        </div>
                        <button onclick="removeFromCart(${item.id})" class="text-gray-400 hover:text-red-500">
                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                    `;
                    container.appendChild(div);
                });
            }

            totalEl.innerText = `$${totalPrice.toLocaleString()} COP`;
            lucide.createIcons(); // Recargar iconos nuevos
        }

        // Función para redirigir a Redes (WhatsApp/TikTok/Instagram)
        function redirectToSocial(platform, product) {
            let url = '';
            const message = `Hola MODRY, estoy interesado en el producto: ${product}`;
            
            if (platform === 'whatsapp') {
                url = `https://wa.me/573176400865?text=${encodeURIComponent(message)}`; // Pon tu número aquí
            } else if (platform === 'instagram') {
                url = 'https://instagram.com/tu_usuario';
            } else if (platform === 'tiktok') {
                url = 'https://tiktok.com/@tu_usuario';
            }
            
            window.open(url, '_blank');
        }

        // Checkout por WhatsApp (Carrito completo)
        function checkoutWhatsApp() {
            if (cart.length === 0) return;
            
            let message = "Hola, quiero realizar el siguiente pedido:\n\n";
            let total = 0;
            
            cart.forEach(item => {
                message += `- ${item.title} (x${item.quantity}): $${(item.price * item.quantity).toLocaleString()}\n`;
                total += item.price * item.quantity;
            });
            
            message += `\nTotal: $${total.toLocaleString()}`;
            const url = `https://wa.me/573176400865?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        }

        // Modal Logic (Diseño 4)
        function openProductModal(title, price, image) {
            modalProduct = { title, price, image, id: Date.now() }; // ID temporal
            
            document.getElementById('modal-title').innerText = title;
            document.getElementById('modal-price').innerText = `$${price.toLocaleString()} COP`;
            document.getElementById('modal-img').src = image;
            
            document.getElementById('product-modal').classList.remove('hidden');
        }

        function closeProductModal() {
            document.getElementById('product-modal').classList.add('hidden');
        }

        function addToCartFromModal() {
            if(modalProduct) {
                addToCart(modalProduct.id, modalProduct.title, modalProduct.price, modalProduct.image);
                closeProductModal();
            }
        }