let likes = 0;
let marcado = false;

function darLike() {

    if (marcado == false) {

        likes = likes + 1;
        marcado = true;

        document.getElementById("corazon").innerHTML = "❤️";
        document.getElementById("estado").innerHTML = "Quitar Like";

    } else {

        likes = likes - 1;
        marcado = false;

        document.getElementById("corazon").innerHTML = "♡";
        document.getElementById("estado").innerHTML = "Dar Like";

    }

    document.getElementById("contador").innerHTML = likes + " Me gusta";

}
