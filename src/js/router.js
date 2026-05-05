// router.js - Simple client-side routing

class Router {
    constructor() {
        this.routes = {};
        this.currentPath = window.location.pathname;
        this.init();
    }
    
    init() {
        // Listen for navigation events
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[data-route]');
            if (link) {
                e.preventDefault();
                this.navigate(link.getAttribute('href'));
            }
        });
        
        // Handle browser back/forward
        window.addEventListener('popstate', () => {
            this.handleRoute(window.location.pathname);
        });
        
        // Initial route handling
        this.handleRoute(this.currentPath);
    }
    
    addRoute(path, handler) {
        this.routes[path] = handler;
    }
    
    navigate(path) {
        history.pushState({}, '', path);
        this.handleRoute(path);
    }
    
    handleRoute(path) {
        // Simple exact match routing
        if (this.routes[path]) {
            this.routes[path]();
        } else {
            // Try to match dynamic routes (like /projects/:id)
            for (const route in this.routes) {
                if (route.includes(':')) {
                    const pattern = route.replace(/:\w+/g, '([^\/]+)');
                    const regex = new RegExp(`^${pattern}$`);
                    if (regex.test(path)) {
                        this.routes[route]();
                        return;
                    }
                }
            }
            
            // 404 - Page not found
            if (this.routes['404']) {
                this.routes['404']();
            }
        }
    }
    
    // Update active nav link
    updateActiveNav() {
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('nav a');
        
        navLinks.forEach(link => {
            const linkPath = link.getAttribute('href');
            if (linkPath === currentPath || 
                (currentPath.endsWith(linkPath) && linkPath !== '/')) {
                link.style.fontWeight = 'bold';
                link.style.color = '#0066cc';
            } else {
                link.style.fontWeight = 'normal';
                link.style.color = '';
            }
        });
    }
}

// Create and export router instance
const router = new Router();

// Add some default routes
router.addRoute('/', () => {
    console.log('Home page loaded');
    document.title = 'Malasha Remmy | Home';
});

router.addRoute('/projects', () => {
    console.log('Projects page loaded');
    document.title = 'Projects | Malasha Remmy';
});

router.addRoute('/thinking', () => {
    console.log('Thinking page loaded');
    document.title = 'Thinking | Malasha Remmy';
});

router.addRoute('/colophon', () => {
    console.log('Colophon page loaded');
    document.title = 'Colophon | Malasha Remmy';
});

router.addRoute('404', () => {
    console.log('404 page loaded');
    document.title = '404 - Page Not Found';
});

// Make router available globally
window.Router = router;