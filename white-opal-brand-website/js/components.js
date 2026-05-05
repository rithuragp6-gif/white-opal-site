// js/components.js

document.addEventListener('DOMContentLoaded', () => {
    // Inject Footer
    const footerPlaceholder = document.getElementById('white-opal-footer');
    if (footerPlaceholder) {
        footerPlaceholder.outerHTML = `
    <footer>
        <div class="container">
            <div class="footer-grid">
                <!-- Left: Logo & Desc -->
                <div class="footer-col">
                    <img src="images/white-opal-logo.png" alt="White Opal" style="height: 40px; margin-bottom: 24px;">
                    <p class="footer-desc">Crafted for presence. Designed for legacy. Experience the true essence of luxury fragrance.</p>
                </div>

                <!-- Center: Links -->
                <div class="footer-col" style="display: flex; gap: 60px; justify-content: center;">
                    <div class="footer-links">
                        <h4>Shop</h4>
                        <ul>
                            <li><a href="shop.html?category=women">Women's Fragrances</a></li>
                            <li><a href="shop.html?category=men">Men's Fragrances</a></li>
                            <li><a href="shop.html?category=unisex">Unisex Blends</a></li>
                            <li><a href="shop.html?category=limited">Limited Edition</a></li>
                        </ul>
                    </div>
                    <div class="footer-links">
                        <h4>Client Care</h4>
                        <ul>
                            <li><a href="contact.html">Contact Us</a></li>
                            <li><a href="about.html#story">Our Story</a></li>
                            <li><a href="about.html#craftsmanship">Craftsmanship</a></li>
                            <li><a href="about.html#ingredients">Ingredients</a></li>
                        </ul>
                    </div>
                </div>

                <!-- Right: Newsletter & Social -->
                <div class="footer-col">
                    <div class="footer-links">
                        <h4>Join the List</h4>
                        <p style="margin-bottom: 20px; font-size: 14px; color: #bbb; line-height: 1.6;">Subscribe for exclusive releases and private events.</p>
                        <form class="newsletter-form" style="display: flex; gap: 10px;">
                            <input type="email" placeholder="Your email address" required style="flex: 1; padding: 12px 16px; background: transparent; border: 1px solid rgba(255,255,255,0.3); color: #fff; outline: none; border-radius: 4px; font-family: var(--font-sans);">
                            <button type="submit" class="btn-hero-primary" style="padding: 12px 24px; font-size: 13px;">Subscribe</button>
                        </form>
                        <div class="footer-social-icons" style="margin-top: 32px; display: flex; gap: 24px;">
                            <a href="https://www.instagram.com/whiteopal2026?igsh=aWM4dzJsZDBxamk0" target="_blank" rel="noopener noreferrer" style="color: #fff; font-size: 18px; transition: color 0.3s ease;"><i class="fa-brands fa-instagram"></i></a>
                            <a href="https://www.facebook.com/share/1AqpSyrCuU/" target="_blank" rel="noopener noreferrer" style="color: #fff; font-size: 18px; transition: color 0.3s ease;"><i class="fa-brands fa-facebook-f"></i></a>
                            <a href="#" target="_blank" rel="noopener noreferrer" style="color: #fff; font-size: 18px; transition: color 0.3s ease;"><i class="fa-brands fa-youtube"></i></a>
                        </div>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                &copy; 2026 White Opal. All Rights Reserved.
            </div>
        </div>
    </footer>
        `;
    }
});
