<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GLOBIN MEDIA - Links</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Arial', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }

        .container {
            max-width: 680px;
            width: 100%;
            text-align: center;
        }

        .profile {
            margin-bottom: 30px;
        }

        .profile-img {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            background: white;
            margin: 0 auto 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 48px;
            font-weight: bold;
            color: #667eea;
            box-shadow: 0 8px 16px rgba(0,0,0,0.2);
            cursor: pointer;
            transition: all 0.5s ease;
        }

        h1 {
            color: white;
            font-size: 32px;
            margin-bottom: 10px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
        }

        .subtitle {
            color: rgba(255,255,255,0.9);
            font-size: 16px;
        }

        .links {
            display: flex;
            flex-direction: column;
            gap: 16px;
        }

        .link-item {
            background: white;
            padding: 18px 24px;
            border-radius: 12px;
            text-decoration: none;
            color: #333;
            font-weight: 600;
            font-size: 16px;
            transition: all 0.3s ease;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }

        .link-item:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.25);
        }

        .icon {
            font-size: 20px;
        }

        footer {
            margin-top: 40px;
            color: rgba(255,255,255,0.8);
            font-size: 14px;
        }

        @keyframes fall {
            to {
                top: 100vh;
                opacity: 0;
            }
        }

        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }

        @media (max-width: 480px) {
            h1 {
                font-size: 26px;
            }
            
            .link-item {
                padding: 16px 20px;
                font-size: 15px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="profile">
            <div class="profile-img">GM</div>
            <h1>GLOBIN MEDIA</h1>
            <p class="subtitle">📱 Semua Link Penting Ada Di Sini</p>
        </div>

        <div class="links">
            <a href="https://drive.google.com/file/d/1yMP6ok-shSiyCbmBXLBOnJkmA5AFsQzd/view?usp=drivesdk" class="link-item" target="_blank">
                <span class="icon">📄</span>
                <span>Google Drive - Dokumen</span>
            </a>

            <a href="https://wa.me/62895343484567" class="link-item" target="_blank">
                <span class="icon">💬</span>
                <span>WhatsApp - Chat Kami</span>
            </a>

            <a href="https://www.instagram.com/veynnn7_?igsh=Zm0wZmppeXN1N3Iw" class="link-item" target="_blank">
                <span class="icon">📸</span>
                <span>Instagram - @veynnn7_</span>
            </a>

            <a href="https://id.shp.ee/KYBaFFan" class="link-item" target="_blank">
                <span class="icon">🛍️</span>
                <span>Shopee - Toko Kami</span>
            </a>

            <a href="https://jagel.link/biolink4886" class="link-item" target="_blank">
                <span class="icon">🔗</span>
                <span>Jagel Link - Bio</span>
            </a>
        </div>

        <footer>
            <p>© 2024 GLOBIN MEDIA. All rights reserved.</p>
        </footer>
    </div>

    <script>
        // Fungsi tracking klik link
        function trackLinkClick(linkName) {
            console.log(`Link diklik: ${linkName}`);
        }

        // Animasi saat halaman dimuat
        window.addEventListener('DOMContentLoaded', () => {
            console.log('🚀 GLOBIN MEDIA Linktree loaded!');
            
            const container = document.querySelector('.container');
            container.style.opacity = '0';
            container.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                container.style.transition = 'all 0.6s ease';
                container.style.opacity = '1';
                container.style.transform = 'translateY(0)';
            }, 100);

            const links = document.querySelectorAll('.link-item');
            links.forEach((link, index) => {
                link.style.opacity = '0';
                link.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    link.style.transition = 'all 0.5s ease';
                    link.style.opacity = '1';
                    link.style.transform = 'translateY(0)';
                }, 300 + (index * 100));
            });
        });

        // Event listener untuk setiap link
        document.addEventListener('DOMContentLoaded', () => {
            const linkItems = document.querySelectorAll('.link-item');
            
            linkItems.forEach(link => {
                link.addEventListener('click', function(e) {
                    const linkText = this.querySelector('span:last-child').textContent;
                    trackLinkClick(linkText);
                    
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 150);
                });

                link.addEventListener('mouseenter', function() {
                    this.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                    this.style.color = 'white';
                    this.querySelectorAll('span').forEach(span => {
                        span.style.color = 'white';
                    });
                });

                link.addEventListener('mouseleave', function() {
                    this.style.background = 'white';
                    this.style.color = '#333';
                    this.querySelectorAll('span').forEach(span => {
                        span.style.color = '#333';
                    });
                });
            });
        });

        // Animasi background gradient
        let gradientAngle = 135;
        setInterval(() => {
            gradientAngle = (gradientAngle + 1) % 360;
            document.body.style.background = 
                `linear-gradient(${gradientAngle}deg, #667eea 0%, #764ba2 100%)`;
        }, 100);

        // Counter view
        function updateViewCounter() {
            let views = localStorage.getItem('globin_views') || 0;
            views = parseInt(views) + 1;
            localStorage.setItem('globin_views', views);
            console.log(`👀 Total views: ${views}`);
        }
        updateViewCounter();

        // Efek partikel
        function createParticle() {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '5px';
            particle.style.height = '5px';
            particle.style.background = 'rgba(255,255,255,0.5)';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.left = Math.random() * window.innerWidth + 'px';
            particle.style.top = '-10px';
            particle.style.animation = 'fall 4s linear';
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 4000);
        }

        setInterval(createParticle, 2000);

        // Easter egg - klik logo
        document.addEventListener('DOMContentLoaded', () => {
            const profileImg = document.querySelector('.profile-img');
            let clickCount = 0;
            
            profileImg.addEventListener('click', () => {
                clickCount++;
                profileImg.style.transform = 'rotate(360deg) scale(1.1)';
                
                setTimeout(() => {
                    profileImg.style.transform = '';
                }, 500);
                
                if (clickCount === 5) {
                    alert('🎉 Easter egg! Terima kasih sudah mengunjungi GLOBIN MEDIA!');
                    clickCount = 0;
                }
            });
        });

        // Share functionality
        function shareLinktree() {
            if (navigator.share) {
                navigator.share({
                    title: 'GLOBIN MEDIA',
                    text: 'Lihat semua link GLOBIN MEDIA!',
                    url: window.location.href
                });
            }
        }

        console.log(`
╔═══════════════════════════════╗
║   GLOBIN MEDIA LINKTREE      ║
║   Version: 1.0               ║
║   © 2024 All Rights Reserved ║
╚═══════════════════════════════╝
        `);
    </script>
</body>
</html>