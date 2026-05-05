// components.js - Reusable UI components

/**
 * Creates a tag element for skills/projects
 */
function createTag(text, color = '#e9ecef') {
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = text;
    tag.style.cssText = `
        display: inline-block;
        background: ${color};
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 0.85rem;
        margin-right: 8px;
        margin-bottom: 8px;
    `;
    return tag;
}

/**
 * Creates a project card element
 */
function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'card';
    
    card.innerHTML = `
        <h3>${project.title}</h3>
        <div class="project-meta">
            <span>${project.date}</span>
            <span>•</span>
            <span>${project.context}</span>
        </div>
        <p>${project.description}</p>
        <div class="tags-container"></div>
        <a href="${project.link}" class="project-link">View details →</a>
    `;
    
    const tagsContainer = card.querySelector('.tags-container');
    project.tags.forEach(tag => {
        tagsContainer.appendChild(createTag(tag));
    });
    
    return card;
}

/**
 * Theme toggle component
 */
class ThemeToggle {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }
    
    init() {
        this.render();
        this.setupEventListeners();
    }
    
    render() {
        this.button = document.createElement('button');
        this.button.className = 'theme-toggle';
        this.button.innerHTML = this.theme === 'dark' ? '☀️' : '🌙';
        this.button.title = 'Toggle theme';
        this.button.setAttribute('aria-label', 'Toggle theme');
        
        this.button.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #0066cc;
            color: white;
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            cursor: pointer;
            font-size: 20px;
            z-index: 1000;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        `;
        
        document.body.appendChild(this.button);
    }
    
    setupEventListeners() {
        this.button.addEventListener('click', () => {
            this.toggleTheme();
        });
    }
    
    toggleTheme() {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', this.theme);
        localStorage.setItem('theme', this.theme);
        this.button.innerHTML = this.theme === 'dark' ? '☀️' : '🌙';
    }
}

/**
 * Mobile navigation component
 */
class MobileNav {
    constructor() {
        this.isOpen = false;
        this.init();
    }
    
    init() {
        this.createToggleButton();
        this.setupEventListeners();
    }
    
    createToggleButton() {
        this.toggleButton = document.createElement('button');
        this.toggleButton.className = 'mobile-nav-toggle';
        this.toggleButton.innerHTML = '☰';
        this.toggleButton.setAttribute('aria-label', 'Toggle navigation');
        
        this.toggleButton.style.cssText = `
            display: none;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: inherit;
        `;
        
        // Insert at beginning of nav
        const nav = document.querySelector('.nav');
        if (nav) {
            nav.insertBefore(this.toggleButton, nav.firstChild);
        }
        
        // Media query for mobile
        if (window.innerWidth <= 768) {
            this.toggleButton.style.display = 'block';
            this.hideDesktopNav();
        }
    }
    
    setupEventListeners() {
        this.toggleButton.addEventListener('click', () => {
            this.toggle();
        });
        
        window.addEventListener('resize', () => {
            if (window.innerWidth <= 768) {
                this.toggleButton.style.display = 'block';
            } else {
                this.toggleButton.style.display = 'none';
                this.showDesktopNav();
            }
        });
    }
    
    toggle() {
        this.isOpen = !this.isOpen;
        const navLinks = document.querySelector('.nav-links');
        
        if (this.isOpen) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '60px';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.background = 'white';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        } else {
            navLinks.style.display = 'none';
        }
    }
    
    hideDesktopNav() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            navLinks.style.display = 'none';
        }
    }
    
    showDesktopNav() {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            navLinks.style.display = 'flex';
            navLinks.style.position = 'static';
            navLinks.style.background = 'transparent';
            navLinks.style.padding = '0';
            navLinks.style.boxShadow = 'none';
        }
    }
}

// Export components for use
window.Components = {
    createTag,
    createProjectCard,
    ThemeToggle,
    MobileNav
};