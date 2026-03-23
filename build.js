// build.js - Simple build script for production

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

class BuildScript {
    constructor() {
        this.sourceDir = 'src';
        this.buildDir = 'dist';
        this.publicDir = 'public';
    }
    
    async run() {
        console.log('🚀 Starting build process...\n');
        
        try {
            // 1. Clean build directory
            this.cleanDirectory(this.buildDir);
            
            // 2. Copy public files to dist
            this.copyDirectory(this.publicDir, this.buildDir);
            
            // 3. Copy and minify CSS
            await this.processCSS();
            
            // 4. Copy and minify JavaScript
            await this.processJS();
            
            // 5. Optimize HTML
            await this.processHTML();
            
            // 6. Generate sitemap
            this.generateSitemap();
            
            // 7. Generate robots.txt
            this.generateRobotsTxt();
            
            console.log('\n✅ Build completed successfully!');
            console.log(`📁 Output directory: ${this.buildDir}`);
            
        } catch (error) {
            console.error('\n❌ Build failed:', error);
            process.exit(1);
        }
    }
    
    cleanDirectory(dir) {
        if (fs.existsSync(dir)) {
            fs.rmSync(dir, { recursive: true });
            console.log(`🗑️  Cleaned ${dir}`);
        }
        fs.mkdirSync(dir, { recursive: true });
    }
    
    copyDirectory(src, dest) {
        if (!fs.existsSync(src)) return;
        
        const entries = fs.readdirSync(src, { withFileTypes: true });
        
        for (const entry of entries) {
            const srcPath = path.join(src, entry.name);
            const destPath = path.join(dest, entry.name);
            
            if (entry.isDirectory()) {
                fs.mkdirSync(destPath, { recursive: true });
                this.copyDirectory(srcPath, destPath);
            } else {
                fs.copyFileSync(srcPath, destPath);
            }
        }
        
        console.log(`📋 Copied ${src} to ${dest}`);
    }
    
    async processCSS() {
        const cssFiles = this.findFiles(this.sourceDir, '.css');
        
        for (const file of cssFiles) {
            const content = fs.readFileSync(file, 'utf-8');
            
            // Simple minification (remove comments, whitespace)
            const minified = content
                .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
                .replace(/\s+/g, ' ') // Collapse whitespace
                .replace(/;\s*}/g, '}') // Remove trailing semicolons
                .trim();
            
            const relativePath = path.relative(this.sourceDir, file);
            const outputPath = path.join(this.buildDir, relativePath);
            const outputDir = path.dirname(outputPath);
            
            fs.mkdirSync(outputDir, { recursive: true });
            fs.writeFileSync(outputPath, minified);
            
            console.log(`🎨 Processed CSS: ${relativePath}`);
        }
    }
    
    async processJS() {
        const jsFiles = this.findFiles(this.sourceDir, '.js');
        
        for (const file of jsFiles) {
            const content = fs.readFileSync(file, 'utf-8');
            
            // Simple minification
            const minified = content
                .replace(/\/\/.*$/gm, '') // Remove single-line comments
                .replace(/\/\*[\s\S]*?\*\//g, '') // Remove multi-line comments
                .replace(/\s+/g, ' ') // Collapse whitespace
                .replace(/\n/g, ' ') // Remove newlines
                .trim();
            
            const relativePath = path.relative(this.sourceDir, file);
            const outputPath = path.join(this.buildDir, relativePath);
            const outputDir = path.dirname(outputPath);
            
            fs.mkdirSync(outputDir, { recursive: true });
            fs.writeFileSync(outputPath, minified);
            
            console.log(`⚡ Processed JS: ${relativePath}`);
        }
    }
    
    async processHTML() {
        const htmlFiles = this.findFiles(this.buildDir, '.html');
        
        for (const file of htmlFiles) {
            let content = fs.readFileSync(file, 'utf-8');
            
            // Simple HTML minification
            content = content
                .replace(/\s+/g, ' ') // Collapse whitespace
                .replace(/>\s+</g, '><') // Remove spaces between tags
                .trim();
            
            fs.writeFileSync(file, content);
            
            const relativePath = path.relative(this.buildDir, file);
            console.log(`📄 Processed HTML: ${relativePath}`);
        }
    }
    
    generateSitemap() {
        const baseUrl = 'https://malasharemmy.github.io';
        const pages = [
            '',
            'projects/',
            'thinking/',
            'colophon.html',
            'privacy.html'
        ];
        
        let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
        
        pages.forEach(page => {
            sitemap += `  <url>
    <loc>${baseUrl}/${page}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${page === '' ? '1.0' : '0.8'}</priority>
  </url>\n`;
        });
        
        sitemap += '</urlset>';
        
        const outputPath = path.join(this.buildDir, 'sitemap.xml');
        fs.writeFileSync(outputPath, sitemap);
        
        console.log('🗺️  Generated sitemap.xml');
    }
    
    generateRobotsTxt() {
        const robots = `User-agent: *
Allow: /

Sitemap: https://malasharemmy.github.io/sitemap.xml`;
        
        const outputPath = path.join(this.buildDir, 'robots.txt');
        fs.writeFileSync(outputPath, robots);
        
        console.log('🤖 Generated robots.txt');
    }
    
    findFiles(dir, extension) {
        const files = [];
        
        const walk = (currentPath) => {
            const entries = fs.readdirSync(currentPath, { withFileTypes: true });
            
            for (const entry of entries) {
                const fullPath = path.join(currentPath, entry.name);
                
                if (entry.isDirectory()) {
                    walk(fullPath);
                } else if (entry.name.endsWith(extension)) {
                    files.push(fullPath);
                }
            }
        };
        
        walk(dir);
        return files;
    }
}

// Run the build script
if (require.main === module) {
    const builder = new BuildScript();
    builder.run();
}

module.exports = BuildScript;