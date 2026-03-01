const sinonimQuestions = [
    ["Ama", "Fakat", "lekin"], ["Cevap", "Yanıt", "javob"], ["Doktor", "Hekim", "shifokor"],
    ["Fakir", "Yoksul", "kambag‘al"], ["Görev", "Vazife", "vazifa"], ["İhtimal", "Olasılık", "ehtimol"],
    ["Kalp", "Yürek", "yurak"], ["Misafir", "Konuk", "mehmon"], ["Öğrenci", "Talebe", "talaba"],
    ["Sene", "Yıl", "yil"], ["Ülke", "Memleket", "mamlakat"], ["Yardım", "Destek", "yordam"],
    ["Zor", "Güç", "qiyin"], ["Zengin", "Varlıklı", "boy"], ["Baş", "Kafa", "bosh"],
    ["Bitirmek", "Tamamlamak", "tugatmoq"], ["Düşünmek", "Sanmak", "o‘ylamoq"], ["Ev", "Konut", "uy"],
    ["Güzel", "Hoş", "chiroyli"], ["Hızlı", "Süratli", "tez"], ["İlginç", "Enteresan", "qiziq"],
    ["İzin", "Müsaade", "ruxsat"], ["Kıyafet", "Elbise", "kiyim"], ["Küçük", "Ufak", "kichik"],
    ["Mutlu", "Mesut", "baxtli"], ["Neden", "Sebep", "sabab"], ["Öğretmen", "Hoca", "o‘qituvchi"],
    ["Para", "Ücret", "pul/haq"], ["Sınav", "İmtihan", "imtihon"], ["Soru", "Sual", "savol"],
    ["Şehir", "Kent", "shahar"], ["Tatil", "İzin", "ta’til"], ["Tehlike", "Risk", "xavf"],
    ["Uzak", "Irak", "uzoq"], ["Üzgün", "Kederli", "xafa"], ["Yakın", "Civar", "yaqin"],
    ["Yanlış", "Hatalı", "noto‘g‘ri"], ["Yavaş", "Ağır", "sekin"], ["Yaşlı", "İhtiyar", "qari"],
    ["Yetenek", "Kabiliyet", "qobiliyat"], ["Zeka", "Akıl", "aql"], ["Başlamak", "Başlatmak", "boshlamoq"],
    ["Bağırmak", "Haykırmak", "baqirmoq"], ["Beklemek", "Sabretmek", "kutmoq"], ["Bilgi", "Malumat", "ma’lumot"],
    ["Bulmak", "Keşfetmek", "topmoq"], ["Ciddi", "Önemli", "muhim"], ["Çaba", "Gayret", "harakat"],
    ["Davranış", "Tutum", "xulq"], ["Değer", "Kıymet", "qadr"]
];

let questions = [];
let currentIndex = 0;
let score = 0;
let wrongList = [];

function startTest() {
    questions = [...sinonimQuestions].sort(() => Math.random() - 0.5);
    currentIndex = 0;
    score = 0;
    wrongList = [];
    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("resultScreen").classList.add("hidden");
    document.getElementById("testScreen").classList.remove("hidden");
    showQuestion();
}

function showQuestion() {
    if (currentIndex >= questions.length) {
        showResult();
        return;
    }

    const [word, synonym, uzb] = questions[currentIndex];

    // Savol matni: Turkcha so'z
    document.getElementById("questionText").textContent = `«${word}»`;
    // Tarjimasi: O'zbekcha ma'nosi
    document.getElementById("translationText").textContent = `(${uzb})`;

    document.getElementById("progress").innerHTML = `<i class="fas fa-tasks"></i> Savol ${currentIndex + 1} / ${questions.length}`;

    // Variantlarni tayyorlash (Faqat turkcha sinonimlar)
    const allSynonyms = sinonimQuestions.map(q => q[1]);
    let distractors = allSynonyms
        .filter(s => s !== synonym)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

    const options = [...distractors, synonym].sort(() => Math.random() - 0.5);

    const container = document.getElementById("options");
    container.innerHTML = "";

    options.forEach(opt => {
        const div = document.createElement("div");
        div.className = "option";
        div.textContent = opt;
        div.onclick = () => checkAnswer(div, opt, synonym);
        container.appendChild(div);
    });

    document.getElementById("feedback").textContent = "";
    document.getElementById("nextBtn").classList.add("hidden");
}

function checkAnswer(element, selected, correct) {
    const allOptions = document.querySelectorAll(".option");
    allOptions.forEach(opt => opt.classList.add("disabled"));

    if (selected === correct) {
        score++;
        element.classList.add("correct");
        document.getElementById("feedback").innerHTML = `<span class="correct-text"><i class="fas fa-check"></i> To'g'ri javob!</span>`;
    } else {
        element.classList.add("wrong");
        // To'g'ri javobni ko'rsatish
        allOptions.forEach(opt => {
            if(opt.textContent === correct) opt.classList.add("correct");
        });
        document.getElementById("feedback").innerHTML = `<span class="wrong-text"><i class="fas fa-times"></i> Noto'g'ri. To'g'risi: ${correct}</span>`;

        // Natija uchun xatolar ro'yxatiga qo'shish
        const [word, syn, uz] = questions[currentIndex];
        wrongList.push({q: word, a: correct, u: uz});
    }

    document.getElementById("scoreDisplay").innerHTML = `<i class="fas fa-check"></i> To‘g‘ri: ${score}`;
    document.getElementById("nextBtn").classList.remove("hidden");
}

function nextQuestion() {
    currentIndex++;
    showQuestion();
}

function showResult() {
    document.getElementById("testScreen").classList.add("hidden");
    const resScreen = document.getElementById("resultScreen");
    resScreen.classList.remove("hidden");

    document.getElementById("finalScoreText").textContent = score;
    const percent = (score / questions.length) * 100;
    document.getElementById("resultMsg").textContent = percent >= 80 ? "Ajoyib natija! 🔥" : "Yaxshi, yana harakat qiling! 📚";

    const list = document.getElementById("wrongAnswersList");
    list.innerHTML = wrongList.length > 0 ? "" : "Hamma savolga to'g'ri javob berdingiz! 🎉";
    wrongList.forEach(item => {
        list.innerHTML += `<div style="margin-bottom: 5px;">❌ <b>${item.q}</b> — ${item.a} (${item.u})</div>`;
    });
}