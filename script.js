
const form = document.getElementById("targetForm");
const result = document.getElementById("result");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const brand = document.getElementById("brand").value.trim();
    const product = document.getElementById("product").value.trim();
    const category = document.getElementById("category").value;
    const price = document.getElementById("price").value;
    const motivation = document.getElementById("motivation").value;
    const need = document.getElementById("need").value.trim();
    const goal = document.getElementById("goal").value;
    const location = document.getElementById("location").value.trim();

    const categoryData = {
        fashion: {
            age: "18-35",
            interests: ["Moda trendleri", "Kişisel stil", "Yeni koleksiyonlar"],
            persona: "Moda trendlerini takip eden, stiline önem veren ve alışverişlerinde görselliği önemseyen tüketici."
        },
        beauty: {
            age: "20-40",
            interests: ["Cilt bakımı", "Güzellik", "Kişisel bakım"],
            persona: "Kişisel bakımına önem veren, ürün içeriklerini araştıran ve güzellik trendlerini takip eden tüketici."
        },
        technology: {
            age: "18-45",
            interests: ["Teknoloji", "Elektronik", "Dijital yenilikler"],
            persona: "Teknolojik gelişmeleri takip eden, ürün özelliklerini karşılaştıran ve işlevselliğe önem veren tüketici."
        },
        food: {
            age: "18-45",
            interests: ["Gastronomi", "Yeni lezzetler", "Yeme içme deneyimleri"],
            persona: "Yeni lezzetler keşfetmeyi seven, ürün deneyimine ve kaliteye önem veren tüketici."
        },
        education: {
            age: "18-35",
            interests: ["Kişisel gelişim", "Eğitim", "Kariyer"],
            persona: "Kendini geliştirmek isteyen, yeni bilgiler öğrenmeye açık ve kariyer hedefleri olan tüketici."
        },
        sports: {
            age: "18-40",
            interests: ["Fitness", "Sağlıklı yaşam", "Spor aktiviteleri"],
            persona: "Aktif yaşam tarzını benimseyen, fiziksel gelişimine önem veren tüketici."
        },
        home: {
            age: "25-50",
            interests: ["Ev dekorasyonu", "Yaşam alanları", "İç tasarım"],
            persona: "Yaşam alanını güzelleştirmek isteyen, konfor ve estetiği önemseyen tüketici."
        },
        other: {
            age: "20-45",
            interests: ["Yeni ürünler", "Günlük ihtiyaçlar", "Yaşam tarzı"],
            persona: "İhtiyaçlarına uygun ürünleri araştıran ve farklı seçenekleri değerlendiren tüketici."
        }
    };

    const motivationData = {
        economy: {
            behavior: "Fiyat karşılaştırması yapar, kampanyaları takip eder ve ekonomik avantajları önemser.",
            message: "Uygun fiyat, avantaj ve tasarruf vurgusu.",
            slogan: "Kaliteden ödün vermeden avantajı yakala!"
        },
        quality: {
            behavior: "Ürün özelliklerini araştırır, yorumları inceler ve dayanıklılığa önem verir.",
            message: "Kalite, güven ve dayanıklılık vurgusu.",
            slogan: "Kaliteyi hisset, farkı keşfet!"
        },
        prestige: {
            behavior: "Marka imajına, tasarıma ve ürünün sunduğu statü algısına önem verir.",
            message: "Prestij, ayrıcalık ve özgünlük vurgusu.",
            slogan: "Tarzını ve ayrıcalığını yansıt!"
        },
        comfort: {
            behavior: "Zaman kazandıran, pratik ve hayatını kolaylaştıran ürünleri tercih eder.",
            message: "Konfor, kolaylık ve pratiklik vurgusu.",
            slogan: "Hayatını kolaylaştıran seçim!"
        },
        trend: {
            behavior: "Sosyal medyadaki yenilikleri takip eder ve popüler ürünleri keşfetmek ister.",
            message: "Yenilik, trend ve güncellik vurgusu.",
            slogan: "Yenilikleri yakala, tarzını yansıt!"
        },
        need: {
            behavior: "İhtiyacına uygun, işlevsel ve güvenilir ürünleri araştırarak satın alır.",
            message: "İhtiyaç, fayda ve çözüm vurgusu.",
            slogan: "İhtiyacın olan çözüm burada!"
        }
    };

    const goalData = {
        sales: {
            platforms: ["Instagram", "TikTok", "Google Ads"],
            message: "Satın almaya yönlendiren, ürünün faydasını ve avantajlarını anlatan içerikler.",
            slogan: "Aradığın ürün, tam da burada!"
        },
        awareness: {
            platforms: ["Instagram", "YouTube", "TikTok"],
            message: "Markayı tanıtan, akılda kalıcı ve dikkat çekici içerikler.",
            slogan: "Yeni bir deneyimle tanışmaya hazır mısın?"
        },
        engagement: {
            platforms: ["Instagram", "TikTok", "Facebook"],
            message: "Soru soran, yorum ve paylaşım yapmaya teşvik eden içerikler.",
            slogan: "Senin fikrin bizim için önemli!"
        },
        traffic: {
            platforms: ["Google Ads", "Instagram", "Facebook"],
            message: "Mağazaya veya internet sitesine yönlendiren açık çağrılar.",
            slogan: "Keşfetmek için hemen ziyaret et!"
        }
    };

    const selectedCategory = categoryData[category];
    const selectedMotivation = motivationData[motivation];
    const selectedGoal = goalData[goal];

    let priceProfile = "";

    if (price === "low") {
        priceProfile = "Ekonomik seçenekleri ve kampanyaları değerlendiren, fiyat duyarlılığı yüksek tüketiciler.";
    } else if (price === "medium") {
        priceProfile = "Fiyat ve kalite dengesini önemseyen, ürünün sunduğu faydayı değerlendiren tüketiciler.";
    } else {
        priceProfile = "Kaliteye, özgünlüğe ve özel deneyimlere önem veren premium tüketiciler.";
    }

    // Basit kural tabanlı uyum puanı.
    // Bu puan istatistiksel başarı veya gerçek müşteri verisi değildir.
    let score = 60;

    if (price === "medium") score += 5;
    if (motivation === "quality") score += 10;
    if (motivation === "need") score += 8;
    if (goal === "awareness") score += 5;
    if (location.trim() !== "") score += 7;
    if (need.length >= 25) score += 5;

    score = Math.min(score, 95);

    let scoreComment = "Başlangıç için iyi bir hedef kitle tanımı.";
    if (score >= 85) {
        scoreComment = "Girdiğin bilgiler arasında güçlü bir stratejik uyum bulunuyor.";
    } else if (score < 70) {
        scoreComment = "Hedef kitle stratejini geliştirmek için daha fazla araştırma yapabilirsin.";
    }

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function(char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }

    const safeBrand = escapeHTML(brand);
    const safeProduct = escapeHTML(product);
    const safeNeed = escapeHTML(need);
    const safeLocation = escapeHTML(location || "Belirtilmedi");

    result.innerHTML = `
        <span class="tag">ANALİZ RAPORU</span>

        <h2>${safeBrand} için hedef kitle analizi</h2>

        <div class="score-card">
            <h3>🎯 Hedef kitle uyum puanı</h3>
            <div class="score-number">%${score}</div>
            <p>${scoreComment}</p>
            <div class="score-track">
                <div class="score-fill" style="width:${score}%"></div>
            </div>
            <p style="font-size:11px; margin-top:10px;">
                Kural tabanlı örnek değerlendirmedir; gerçek başarı olasılığı değildir.
            </p>
        </div>

        <div class="result-grid">

            <div class="result-card">
                <h3>👥 Önerilen yaş aralığı</h3>
                <p>${selectedCategory.age} yaş</p>
            </div>

            <div class="result-card">
                <h3>📍 Hedef bölge</h3>
                <p>${safeLocation}</p>
            </div>

            <div class="result-card full">
                <h3>🧑 Örnek müşteri personası</h3>
                <p>${selectedCategory.persona}</p>
            </div>

            <div class="result-card full">
                <h3>💰 Fiyat segmentine uygun profil</h3>
                <p>${priceProfile}</p>
            </div>

            <div class="result-card full">
                <h3>💡 İlgi alanları</h3>
                <ul>
                    ${selectedCategory.interests.map(item => `<li>${item}</li>`).join("")}
                </ul>
            </div>

            <div class="result-card full">
                <h3>🛒 Satın alma davranışı</h3>
                <p>${selectedMotivation.behavior}</p>
            </div>

            <div class="result-card full">
                <h3>🗣️ Önerilen iletişim dili</h3>
                <p>${selectedMotivation.message}</p>
            </div>

            <div class="result-card full">
                <h3>📱 Reklam platformları</h3>
                <ul>
                    ${selectedGoal.platforms.map(item => `<li>${item}</li>`).join("")}
                </ul>
            </div>

            <div class="result-card full">
                <h3>📢 Reklam stratejisi</h3>
                <p>${selectedGoal.message}</p>
            </div>

            <div class="result-card full">
                <h3>✨ Reklam sloganı</h3>
                <p><strong>${selectedMotivation.slogan}</strong></p>
                <p>${selectedGoal.slogan}</p>
            </div>

            <div class="result-card full">
                <h3>📝 Ürün ve ihtiyaç</h3>
                <p>${safeProduct}: ${safeNeed}</p>
            </div>

        </div>

        <p style="font-size:12px; margin-top:20px;">
            Bu rapor, kullanıcı tarafından girilen bilgilere dayalı
            kural tabanlı tahmini öneriler sunar. Yaş aralıkları,
            ilgi alanları ve platformlar doğrulanmış müşteri verileri
            değildir. Gerçek reklam kampanyaları öncesinde araştırma
            ve test yapılmalıdır.
        </p>

        <button class="main-button download-button" onclick="downloadReport()">
            📄 PDF Raporunu İndir
        </button>
    `;

    result.style.display = "block";
    result.scrollIntoView({ behavior: "smooth" });
});

// PDF indirme: Tarayıcının yazdırma ve PDF kaydetme özelliği
function downloadReport() {
    window.print();
}

