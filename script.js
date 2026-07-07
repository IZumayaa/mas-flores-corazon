
onload = () => {
      const c = setTimeout(() => {
        document.body.classList.remove("not-loaded");
        
        function createShootingStar() {
          const star = document.createElement('div');
          star.className = 'shooting-star';
          star.style.top = Math.random() * 60 + '%';
          star.style.animationDelay = '0s';
          star.style.animationDuration = (Math.random() * 1.5 + 2) + 's';
          
          document.querySelector('.shooting-stars').appendChild(star);
          
          setTimeout(() => {
            star.remove();
          }, 4000);
        }
        
        setInterval(() => {
          if (Math.random() > 0.3) { 
            createShootingStar();
          }
        }, Math.random() * 5000 + 3000);
        clearTimeout(c);
      }, 1000);
    };

    const starsContainer = document.querySelector(".stars");

for(let i = 0; i < 200; i++){

    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random()*100 + "%";

    star.style.top = Math.random()*100 + "%";

    const size = Math.random()*3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.animationDuration =
        (Math.random()*3 + 1) + "s";

    star.style.animationDelay =
        (Math.random()*5) + "s";

    starsContainer.appendChild(star);

}

const boton = document.getElementById("mostrarBtn");
const mensaje = document.getElementById("mensaje");

const texto = "Recueda que siempre estare para ti corazón y siempre te voy a querer con todo mi corazón.";

boton.addEventListener("click", () => {

    boton.style.display = "none"; // Oculta el botón

    mensaje.textContent = "";

    let i = 0;

    function escribir() {
        if (i < texto.length) {
            mensaje.textContent += texto.charAt(i);
            i++;
            setTimeout(escribir, 45); // velocidad
        }
    }

    escribir();
});