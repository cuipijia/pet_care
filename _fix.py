<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>萌宠洗护 | 专业宠物美容护理</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Noto Sans SC',sans-serif;line-height:1.6;color:#333;background:#f9f9f9}
html{scroll-behavior:smooth}
.navbar{background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);padding:1rem 2rem;position:fixed;width:100%;top:0;z-index:1000;box-shadow:0 2px 10px rgba(0,0,0,.1)}
.nav-container{max-width:1200px;margin:0 auto;display:flex;justify-content:space-between;align-items:center}
.logo{color:#fff;font-size:1.5rem;font-weight:700;display:flex;align-items:center;gap:10px}
.logo-icon{width:40px;height:40px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.2rem}
.nav-links{display:flex;list-style:none;gap:2rem}
.nav-links a{color:#fff;text-decoration:none;font-weight:500;transition:opacity .3s}
.nav-links a:hover{opacity:.8}
.mobile-menu-btn{display:none;color:#fff;font-size:1.5rem;cursor:pointer;background:none;border:none}
.hero{background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;color:#fff;padding:8rem 2rem 4rem}
.hero-content{max-width:800px}
.hero h1{font-size:3rem;margin-bottom:1rem;font-weight:700}
.hero p{font-size:1.2rem;margin-bottom:2rem;opacity:.9}
.cta-btn{display:inline-block;background:#fff;color:#667eea;padding:1rem 2.5rem;border-radius:50px;text-decoration:none;font-weight:600;font-size:1.1rem;transition:transform .3s,box-shadow .3s;box-shadow:0 4px 15px rgba(0,0,0,.2)}
.cta-btn:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(0,0,0,.3)}
section{padding:6rem 2rem}
.container{max-width:1200px;margin:0 auto}
.section-title{text-align:center;margin-bottom:3rem}
.section-title h2{font-size:2.5rem;color:#333;margin-bottom:1rem}
.section-title p{color:#666;font-size:1.1rem}
.services{background:#fff}
.services-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:2rem}
.service-card{background:#f9f9f9;border-radius:15px;padding:2rem;text-align:center;transition:transform .3s,box-shadow .3s,border-color .3s;border:2px solid transparent}
.service-card:hover{transform:translateY(-5px);box-shadow:0 10px 30px rgba(0,0,0,.1);border-color:#667eea}
.service-icon{width:80px;height:80px;background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 1.5rem;font-size:2rem;color:#fff}
.service-card h3{color:#333;margin-bottom:1rem;font-size:1.3rem}
.service-card p{color:#666;font-size:.95rem}
.price-tag{display:inline-block;background:#667eea;color:#fff;padding:.5rem 1.5rem;border-radius:20px;font-weight:600;margin-top:1rem;font-size:.9rem}
.about{background:#f8f8f8}
.about-content{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center}
.about-image{background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);border-radius:20px;height:400px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:6rem}
.about-text h2{font-size:2.5rem;color:#333;margin-bottom:1.5rem}
.about-text p{color:#666;margin-bottom:1rem;line-height:1.8}
.features{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5rem;margin-top:2rem}
.feature-item{display:flex;align-items:center;gap:.5rem;color:#555}
.feature-check{color:#667eea;font-weight:bold;font-size:1.2rem}
.gallery{background:#fff}
.gallery-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.5rem}
.gallery-item{position:relative;border-radius:15px;overflow:hidden;aspect-ratio:4/3;background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);display:flex;align-items:center;justify-content:center;color:#fff;font-size:3rem;transition:transform .3s}
.gallery-item:hover{transform:scale(1.02)}
.contact{background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);color:#fff}
.contact-content{display:grid;grid-template-columns:1fr 1fr;gap:4rem}
.contact-info h2{font-size:2.5rem;margin-bottom:2rem}
.contact-details{display:flex;flex-direction:column;gap:1.5rem}
.contact-item{display:flex;align-items:flex-start;gap:1rem}
.contact-icon{width:50px;height:50px;background:rgba(255,255,255,.2);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0}
.contact-text h4{margin-bottom:.3rem;font-size:1.1rem}
.contact-text p{opacity:.9;font-size:.95rem}
.contact-form{background:#fff;border-radius:20px;padding:2.5rem;color:#333}
.form-group{margin-bottom:1.5rem}
.form-group label{display:block;margin-bottom:.5rem;font-weight:500;color:#555}
.form-group input,.form-group textarea,.form-group select{width:100%;padding:.8rem 1rem;border:2px solid #e0e0e0;border-radius:10px;font-size:1rem;font-family:inherit;transition:border-color .3s}
.form-group input:focus,.form-group textarea:focus,.form-group select:focus{outline:none;border-color:#667eea}
.form-group textarea{resize:vertical;min-height:120px}
.submit-btn{width:100%;padding:1rem;background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);color:#fff;border:none;border-radius:10px;font-size:1.1rem;font-weight:600;cursor:pointer;transition:transform .3s,box-shadow .3s}
.submit-btn:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(102,126,234,.4)}
.footer{background:#2c2c2c;color:#fff;padding:2rem;text-align:center}
.footer p{opacity:.7;font-size:.9rem}
.footer .social-links{display:flex;justify-content:center;gap:1.5rem;margin-top:1rem}
.social-links a{color:#fff;font-size:1.5rem;opacity:.7;transition:opacity .3s}
.social-links a:hover{opacity:1}
@media(max-width:768px){
.nav-links{display:none}
.mobile-menu-btn{display:block}
.hero h1{font-size:2rem}
.hero p{font-size:1rem}
.about-content{grid-template-columns:1fr;gap:2rem}
.about-image{height:300px}
.contact-content{grid-template-columns:1fr;gap:2rem}
.features{grid-template-columns:1fr}
.section-title h2{font-size:2rem}}
/* Environment Carousel */
.environment{background:#f8f8f8;padding-bottom:4rem}
.carousel-container{position:relative;max-width:1000px;margin:0 auto;overflow:hidden;border-radius:20px;box-shadow:0 8px 30px rgba(0,0,0,.12)}
.carousel-track{display:flex;transition:transform .5s ease-in-out}
.carousel-slide{min-width:100%;position:relative}
.carousel-slide img{width:100%;height:500px;object-fit:cover;display:block}
.carousel-overlay{position:absolute;bottom:0;left:0;right:0;background:linear-gradient(transparent,rgba(0,0,0,.7));padding:3rem 2rem 2rem;color:#fff}
.carousel-overlay h3{font-size:1.6rem;margin-bottom:.3rem}
.carousel-overlay p{font-size:.95rem;opacity:.9;line-height:1.6}
.carousel-btn{position:absolute;top:50%;transform:translateY(-50%);background:rgba(255,255,255,.25);color:#fff;border:none;width:50px;height:50px;border-radius:50%;font-size:1.5rem;cursor:pointer;transition:background .3s;z-index:10;backdrop-filter:blur(4px)}
.carousel-btn:hover{background:rgba(255,255,255,.45)}
.carousel-btn.prev{left:16px}
.carousel-btn.next{right:16px}
.carousel-dots{display:flex;justify-content:center;gap:10px;margin-top:1.5rem}
.carousel-dots button{width:12px;height:12px;border-radius:50%;border:2px solid #667eea;background:transparent;cursor:pointer;transition:all .3s;padding:0}
.carousel-dots button.active{background:#667eea;transform:scale(1.2)}
@media(max-width:768px){
.carousel-slide img{height:320px}
.carousel-overlay{padding:2rem 1.2rem 1.2rem}
.carousel-overlay h3{font-size:1.3rem}
.carousel-btn{width:40px;height:40px;font-size:1.2rem}}
@media(max-width:480px){
.hero h1{font-size:1.5rem}
.cta-btn{padding:.8rem 2rem;font-size:1rem}
.contact-form{padding:1.5rem}}
</style>
  
  
  <script src="https://webapi.amap.com/maps?v=2.0&key=ace0bb7f06399303cb76a3a749fbd162">
// 高德地图
function initMap() {
    var c = document.getElementById('mapContainer');
    if (!c) return;
    if (typeof AMap === 'undefined') {
        c.innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;color:#999;font-size:13px;background:#f8f8f8;border-radius:16px;text-align:center;padding:1rem"><div style="font-size:2rem;margin-bottom:.3rem">🗺</div><div style="font-weight:500;color:#666">陕西北路1620号</div><div style="color:#bbb;font-size:11px;margin-top:4px">上海市宜川路街道</div></div>';
        return;
    }
    try {
        var map = new AMap.Map('mapContainer', {
            zoom: 16,
            center: [121.4485, 31.2650],
            mapStyle: 'amap://styles/fresh',
            showIndoorMap: false,
            features: ['bg','road','point']
        });
        var marker = new AMap.Marker({
            position: [121.4485, 31.2650],
            icon: new AMap.Icon({
                size: new AMap.Size(36, 48),
                image: 'https://webapi.amap.com/theme/v1.3/markers/n/mark_r.png',
                imageSize: new AMap.Size(36, 48),
                imageOffset: new AMap.Pixel(-18, -48)
            }),
            anchor: 'bottom-center',
            offset: new AMap.Pixel(0, -5)
        });
        marker.setMap(map);
        var info = new AMap.InfoWindow({
            content: '<div style="padding:8px 6px;line-height:1.6;min-width:160px"><div style="font-weight:700;font-size:14px;color:#333">🐾 萌宠洗护之家</div><div style="color:#888;font-size:12px;margin-top:2px">上海市宜川路街道陕西北路1620号</div></div>',
            offset: new AMap.Pixel(0, -32),
            closeWhenClickMap: true
        });
        info.open(map, marker.getPosition());
        marker.on('click', function() { info.open(map, marker.getPosition()); });
    } catch(e) {
        c.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#999;font-size:13px;background:#f5f5f5;border-radius:16px">🗺️ 陕西北路1620号</div>';
    }
}</script>
</head>
<body>
<nav class="navbar">
<div class="nav-container">
<div class="logo"><div class="logo-icon">🐾</div>萌宠洗护之家</div>
<ul class="nav-links">
<li><a href="#home">首页</a></li>
<li><a href="#services">服务项目</a></li>
<li><a href="#about">关于我们</a></li>
<li><a href="#environment">店内环境</a></li><li><a href="#environment">店内环境</a></li><li><a href="#gallery">作品展示</a></li>
<li><a href="#contact">联系我们</a></li>
</ul>
<button class="mobile-menu-btn" id="menuBtn">☰</button>
</div>
</nav>
<section class="hero" id="home">
<div class="hero-content">
<h1>专业宠物美容护理服务</h1>
<p>让您的爱宠焕发活力，享受星级洗护体验</p>
<a href="#contact" class="cta-btn">立即预约</a>
</div>
</section>
<section class="services" id="services">
<div class="container">
<div class="section-title"><h2>我们的服务</h2><p>为您的宠物提供全方位的专业护理服务</p></div>
<div class="services-grid">
<div class="service-card"><div class="service-icon">🛁</div><h3>基础洗护</h3><p>专业洗澡、吹毛、剪指甲、耳道清洁、肛门腺清理</p><span class="price-tag">¥80起</span></div>
<div class="service-card"><div class="service-icon">✂️</div><h3>美容造型</h3><p>全身修剪、造型设计、染色、美容SPA护理</p><span class="price-tag">¥150起</span></div>
<div class="service-card"><div class="service-icon">💆</div><h3>深度护理</h3><p>药浴治疗、皮肤护理、去油除螨、毛发护理</p><span class="price-tag">¥200起</span></div>
<div class="service-card"><div class="service-icon">🚿</div><h3>SPA水疗</h3><p>水疗按摩、精油护理、减压放松、芳香疗法</p><span class="price-tag">¥280起</span></div>
</div>
</div>
</section>
<section class="about" id="about">
<div class="container">
<div class="about-content">
<div class="about-image">🐕‍🦺</div>
<div class="about-text">
<h2>关于萌宠洗护之家</h2>
<p>我们是一家专业从事宠物美容护理的服务机构，拥有多年行业经验和专业的美容师团队。我们致力于为每一只宠物提供最贴心的护理服务，让它们在舒适愉悦的环境中享受美容护理。</p>
<p>所有美容师均经过专业培训认证，熟悉各类犬猫的品种特性，能够根据宠物的个体差异提供个性化的护理方案。</p>
<div class="features">
<div class="feature-item"><span class="feature-check">✓</span><span>专业认证美容师</span></div>
<div class="feature-item"><span class="feature-check">✓</span><span>进口专业产品</span></div>
<div class="feature-item"><span class="feature-check">✓</span><span>一对一贴心服务</span></div>
<div class="feature-item"><span class="feature-check">✓</span><span>卫生安全环境</span></div>
</div>
</div>
</div>
</div>
</section>
<section class="environment" id="environment">
<div class="container">
<div class="section-title"><h2>店内环境</h2><p>温馨舒适的环境，给您的爱宠家一般的体验</p></div>
<div class="carousel-container">
<div class="carousel-track" id="carouselTrack">
<div class="carousel-slide">
<img src="images/env-reception.jpg" alt="温馨接待大厅" loading="lazy">
<div class="carousel-overlay"><h3>温馨接待大厅</h3><p>明亮宽敞的接待区，配备舒适等候沙发、免费WiFi和宠物饮水机，柔和的灯光与木质装修营造温馨氛围。</p></div>
</div>
<div class="carousel-slide">
<img src="images/env-grooming.jpg" alt="专业美容工作室" loading="lazy">
<div class="carousel-overlay"><h3>专业美容工作室</h3><p>进口专业美容设备、恒温洗浴系统、负离子吹风机，每个工位独立消毒，给宠物最安全的美容体验。</p></div>
</div>
<div class="carousel-slide">
<img src="images/env-care.jpg" alt="健康护理专区" loading="lazy">
<div class="carousel-overlay"><h3>健康护理专区</h3><p>配备药浴设备、SPA水疗池和全套专业护理工具，为有特殊需求的宠物提供专属的健康护理服务。</p></div>
</div>
<div class="carousel-slide">
<img src="images/env-boarding.jpg" alt="舒适寄养空间" loading="lazy">
<div class="carousel-overlay"><h3>舒适寄养空间</h3><p>独立宽敞的寄养笼舍，每日定时清洁消毒，柔软睡垫和玩具配备齐全，24小时监控让您安心出远门。</p></div>
</div>
</div>
<button class="carousel-btn prev" onclick="prevSlide()">❮</button>
<button class="carousel-btn next" onclick="nextSlide()">❯</button>
</div>
<div class="carousel-dots" id="carouselDots"></div>
</div>
</section><section class="map-section" id="map">
<div class="map-container">
<div class="map-info">
<h3>📍 萌宠洗护之家</h3>
<p style="color:#666;font-size:.95rem;margin-bottom:.8rem">上海市宜川路街道陕西北路1620号</p>
<div class="map-detail"><span class="map-detail-icon">🚇</span><span>7号线岚皋路站 步行10分钟</span></div>
<div class="map-detail"><span class="map-detail-icon">🅿️</span><span>门前免费停车位</span></div>
<div style="margin-top:1rem;font-size:.85rem;color:#888;line-height:1.6;background:#f9f9ff;padding:.8rem 1rem;border-radius:10px">
💡 位于陕西北路与宜川路交叉口附近，临街店铺，门头清晰可见
</div>
</div>
<div class="map-box">
<div id="mapContainer" style="width:100%;height:280px;border-radius:16px;overflow:hidden"></div>
</div>
</div>
</section>
<section class="contact" id="contact">
<div class="container">
<div class="contact-content">
<div class="contact-info">
<h2>联系我们</h2>
<div class="contact-details">
<div class="contact-item"><div class="contact-icon">📍</div><div class="contact-text"><h4>地址</h4><p>上海市宜川路街道陕西北路1620号</p></div></div><div class="contact-item"><div class="contact-icon">🗺️</div><div class="contact-text"><h4>查看地图</h4><p><a href="#map" style="color:#fff;text-decoration:underline">点击查看店铺位置地图</a></p></div></div>
<div class="contact-item"><div class="contact-icon">📞</div><div class="contact-text"><h4>电话</h4><p>021-5888-8888</p></div></div>
<div class="contact-item"><div class="contact-icon">⏰</div><div class="contact-text"><h4>营业时间</h4><p>周一至周日 9:00-21:00</p></div></div>
<div class="contact-item"><div class="contact-icon">📧</div><div class="contact-text"><h4>邮箱</h4><p>contact@petgrooming.com</p></div></div>
</div>
</div>
<div class="contact-form">
<h3>预约服务</h3>
<form id="bookingForm">
<div class="form-group"><label for="name">您的姓名</label><input type="text" id="name" name="name" required placeholder="请输入姓名"></div>
<div class="form-group"><label for="phone">联系电话</label><input type="tel" id="phone" name="phone" required placeholder="请输入手机号"></div>
<div class="form-group"><label for="pet">宠物类型</label>
<select id="pet" name="pet" required>
<option value="">请选择</option>
<option value="dog">狗狗</option>
<option value="cat">猫咪</option>
<option value="other">其他</option>
</select></div>
<div class="form-group"><label for="service">服务项目</label>
<select id="service" name="service" required>
<option value="">请选择</option>
<option value="basic">基础洗护</option>
<option value="grooming">美容造型</option>
<option value="care">深度护理</option>
<option value="spa">SPA水疗</option>
</select></div>
<div class="form-group"><label for="message">备注信息</label><textarea id="message" name="message" placeholder="请告诉我们宠物的基本情况和特殊需求"></textarea></div>
<button type="submit" class="submit-btn">提交预约</button>
</form>
</div>
</div>
</div>
</section>
<footer class="footer">
<p>&copy; 2024 萌宠洗护之家. All rights reserved.</p>
<div class="social-links">
<a href="#" title="微信">💬</a>
<a href="#" title="微博">📱</a>
<a href="#" title="小红书">📷</a>
</div>
</footer>
<script>
document.getElementById('menuBtn').addEventListener('click',function(){var n=document.querySelector('.nav-links'),o=n.style.display==='flex';n.style.display=o?'':'flex';n.style.flexDirection='column';n.style.position='absolute';n.style.top='70px';n.style.left='0';n.style.right='0';n.style.background='linear-gradient(135deg,#667eea 0%,#764ba2 100%)';n.style.padding='1rem 2rem';if(!o)n.style.display='flex';else n.style.display=''});
document.querySelectorAll('.nav-links a').forEach(function(a){a.addEventListener('click',function(){if(window.innerWidth<=768){document.querySelector('.nav-links').style.display=''}})});
document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=document.querySelector(this.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth',block:'start'})})});
document.getElementById('bookingForm').addEventListener('submit',function(e){e.preventDefault();var n=document.getElementById('name').value;alert('感谢 '+n+' 的预约！我们会尽快与您联系确认。');this.reset()});

// Carousel
var carouselIndex = 0;
var carouselTrack, carouselDots, slideCount;

function initCarousel() {
    carouselTrack = document.getElementById('carouselTrack');
    carouselDots = document.getElementById('carouselDots');
    if (!carouselTrack) return;
    slideCount = carouselTrack.children.length;
    carouselDots.innerHTML = '';
    for (var i = 0; i < slideCount; i++) {
        var dot = document.createElement('button');
        dot.onclick = (function(idx) { return function() { goToSlide(idx); }; })(i);
        if (i === 0) dot.className = 'active';
        carouselDots.appendChild(dot);
    }
}

function goToSlide(idx) {
    if (!carouselTrack) return;
    if (idx < 0) idx = slideCount - 1;
    if (idx >= slideCount) idx = 0;
    carouselIndex = idx;
    carouselTrack.style.transform = 'translateX(-' + (idx * 100) + '%)';
    var dots = carouselDots.children;
    for (var i = 0; i < dots.length; i++) {
        dots[i].className = i === idx ? 'active' : '';
    }
}

function nextSlide() { goToSlide(carouselIndex + 1); }
function prevSlide() { goToSlide(carouselIndex - 1); }

// Auto advance every 4 seconds
var carouselTimer;
function startAutoPlay() {
    stopAutoPlay();
    carouselTimer = setInterval(function() { nextSlide(); }, 4000);
}
function stopAutoPlay() { if (carouselTimer) { clearInterval(carouselTimer); carouselTimer = null; } }

// Init on load
document.addEventListener('DOMContentLoaded', function() {
    initCarousel();setTimeout(function(){try{initMap()}catch(e){}},800);
    startAutoPlay();
    var container = document.querySelector('.carousel-container');
    if (container) {
        container.addEventListener('mouseenter', stopAutoPlay);
        container.addEventListener('mouseleave', startAutoPlay);
    }
});
