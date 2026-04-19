function serchOpen(){
    let search = document.getElementById("search")
    search.style.width = "100%"
}
function cart(){
    let cart = document.getElementById("cart")
    cart.style.width = "40%";
    cart.style.display = "block";
}
function closeCart(){
    let cart = document.getElementById("cart")
    cart.style.width = "0%";
}
function zoom() {
    let cart = document.getElementById("cart");

    // التحقق مما إذا كان العرض 100% وإذا كان كذلك، يرجع للحالة الأصلية
    if (cart.style.width === "100%") {
        cart.style.width = "40%";  // العرض الأصلي
    } else {
        cart.style.width = "100%";  // تكبير العنصر
        cart.style.height = "100vh";
    }
}

function dropNavOpen(){
    let dropNav = document.getElementById("nav");
    let btnDropNavOpen = document.getElementById("dropNavOpen");
    let btnDropNavClose = document.getElementById("dropNavClose");
    dropNav.style.height = "100vh";
    btnDropNavOpen.style.display = "none"
    btnDropNavClose.style.display = "block"
}
function dropNavClose(){
    let dropNav = document.getElementById("nav");
    let btnDropNavOpen = document.getElementById("dropNavOpen");
    let btnDropNavClose = document.getElementById("dropNavClose");
    dropNav.style.height = "0vh";
    btnDropNavClose.style.display = "none";
    btnDropNavOpen.style.display = "block"


}
let productsContainer = document.querySelector(".products");
let productBoxes = document.querySelectorAll(".products .box");

let position = 0;
const moveStep = 150; // مقدار التحريك لكل خطوة
const totalWidth = productBoxes.length * moveStep; // عرض كل المنتجات الأصلية
const resetPosition = -(totalWidth); // المكان الذي سنعود منه للبداية

function moveToLeft() {
    position -= moveStep;

    if (position <= resetPosition) {
        position = 0; // إعادة المنتجات إلى البداية بدون تأخير
        productsContainer.style.transition = "none"; // إزالة الـ animation للحركة السلسة
    } else {
        productsContainer.style.transition = "transform 0.5s ease-in-out";
    }

    productsContainer.style.transform = `translateX(${position}px)`;
}

function moveToRight() {
    position += moveStep;

    if (position > 0) {
        position = -totalWidth; // عند الرجوع لأقصى اليمين، انتقل إلى آخر المنتجات
        productsContainer.style.transition = "none";
    } else {
        productsContainer.style.transition = "transform 0.5s ease-in-out";
    }

    productsContainer.style.transform = `translateX(${position}px)`;
}
/*timing */
// تحديد تاريخ العد التنازلي (ضع التاريخ المستهدف هنا)
const countdownDate = new Date("2025-04-01T00:00:00").getTime();

// تحديث الوقت كل ثانية
let countdownFunction = setInterval(function () {
    let now = new Date().getTime();
    let timeLeft = countdownDate - now;

    if (timeLeft <= 0) {
        clearInterval(countdownFunction);
        document.querySelector(".timeing").innerHTML = "<h3>Time is up!</h3>";
        return;
    }

    // حساب الأيام والساعات والدقائق والثواني
    let days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    let hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    // تحديث القيم في الصفحة
    document.querySelectorAll(".time span")[0].innerText = days < 10 ? "0" + days : days;
    document.querySelectorAll(".time span")[1].innerText = hours < 10 ? "0" + hours : hours;
    document.querySelectorAll(".time span")[2].innerText = minutes < 10 ? "0" + minutes : minutes;
    document.querySelectorAll(".time span")[3].innerText = seconds < 10 ? "0" + seconds : seconds;
}, 1000);

function viewAllProduts(){
    let products = document.querySelector(".ourProducts .container .products");
    products.style.height = "140vh";
}