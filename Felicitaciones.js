let currentPage = 0;
        let ribbonRemoved = false;
        const totalPages = 6;
        
        function removeRibbon() {
            if (ribbonRemoved) return;
            
            ribbonRemoved = true;
            const ribbon = document.getElementById('ribbonBow');
            const instructions = document.getElementById('instructions');
            const navigation = document.getElementById('navigation');
            const pageIndicator = document.getElementById('pageIndicator');
            
            // Animar la caída del moño
            ribbon.classList.add('fall');
            
            // Ocultar instrucciones y mostrar navegación
            instructions.classList.add('hidden');
            
            setTimeout(() => {
                navigation.style.display = 'flex';
                pageIndicator.style.display = 'flex';
                updateNavigation();
            }, 500);
            
            // Remover el moño
            setTimeout(() => {
                ribbon.remove();
            }, 1000);
        }
        
        function showPage(pageNum) {
            // Ocultar todas las páginas
            for (let i = 0; i < totalPages; i++) {
                const page = document.getElementById(`page${i}`);
                if (page) {
                    page.classList.remove('active');
                }
            }
            
            // Mostrar página actual
            const currentPageEl = document.getElementById(`page${pageNum}`);
            if (currentPageEl) {
                currentPageEl.classList.add('active');
            }
            
            // Actualizar indicadores
            const dots = document.querySelectorAll('.dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === pageNum);
            });
        }
        
        function nextPage() {
            if (currentPage < totalPages - 1) {
                currentPage++;
                showPage(currentPage);
                updateNavigation();
            }
        }
        
        function prevPage() {
            if (currentPage > 0) {
                currentPage--;
                showPage(currentPage);
                updateNavigation();
            }
        }
        
        function updateNavigation() {
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            
            prevBtn.disabled = currentPage === 0;
            nextBtn.disabled = currentPage === totalPages - 1;
        }
        
        // Navegación con teclado
        document.addEventListener('keydown', function(e) {
            if (!ribbonRemoved) return;
            
            if (e.key === 'ArrowRight') {
                nextPage();
            } else if (e.key === 'ArrowLeft') {
                prevPage();
            }
        });