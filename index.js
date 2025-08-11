const add = document.querySelectorAll(".quantity")
const plus = document.querySelectorAll(".fa-plus-circle")
const mainus = document.querySelectorAll(".fa-minus-circle")
const remove = document.querySelectorAll(".fa-trash-alt")
const section = document.querySelector(".card")
const total1 = document.querySelector(".total")
const unit = document.querySelectorAll(".unit-price")
const heart = document.querySelectorAll(".fa-heart")

let total = 0
plus.forEach(x)
function x(z, index) {
    z.addEventListener("click", function () {

        add[index].textContent = parseInt(add[index].textContent) + 1
        total += parseInt(unit[index].textContent)
        total1.textContent = total.toFixed(2)



    })
}

mainus.forEach(y)
function y(z1, index) {
    z1.addEventListener("click", function () {
        if (add[index].textContent > 0) {
            add[index].textContent = parseInt(add[index].textContent) - 1
            total -= parseInt(unit[index].textContent)
            total1.textContent = total.toFixed(2)

        }
    })
}

remove.forEach((a, index) => {
    a.addEventListener("click", () => {
        const card = a.closest(".card");
        if (card) {
            card.remove()
        }
    });
});


heart.forEach(w)
function w(z2) {
    z2.addEventListener("click", function () {
        if (z2.style.color === "black") {
            z2.style.color = "red"

        }
        else {
            z2.style.color = "black"
        }
    })
}