console.log("Script funcionando!")
const dias = document.getElementById("dias");
const horas = document.getElementById("horas");
const minutos = document.getElementById("minutos");
const segundos = document.getElementById("segundos");

const areaConfetes = document.getElementById("confetes");

const titulo = document.querySelector(".cabecalho h1");
const contador = document.querySelector(".contador");

const envelope = document.querySelector(".envelope");

const somPato = document.getElementById("som_pato");
console.log(somPato);

envelope.addEventListener("click", abrirEnvelope);

let confetesSoltos = false;

const coresConfetes = [
	"#c20202",
	"#e8dd02",
	"#02c9e8",
	"#0216c9",
	"#0fc902",
	"#7002c9",
	"#dd02e8",
	"#e8026e"
]

const aniversario = new Date(2026, 7, 28, 0, 0, 0);

function atualizarContador(){
	const agora = new Date();
	const diferenca = aniversario - agora;

	const diasRestantes = Math.floor(diferenca / (1000 * 60 * 60 * 24));

	const horasRestantes = Math.floor((diferenca / (1000 * 60 * 60)) % 24);

	const minutosRestantes = Math.floor((diferenca / (1000 * 60)) % 60);

	const segundosRestantes = Math.floor((diferenca / 1000) % 60);

	dias.textContent = String(diasRestantes).padStart(2, "0");
	horas.textContent = String(horasRestantes).padStart(2, "0");
	minutos.textContent = String(minutosRestantes).padStart(2, "0");
	segundos.textContent = String(segundosRestantes).padStart(2, "0");

	if(diferenca <= 0 && confetesSoltos === false){
		console.log("FELIZ ANIVERSÁRIO! 💕");

		titulo.textContent = "FELIZ ANIVERSÁRIO! 🎉";

		contador.style.display = "none";

		soltarConfetes();

		confetesSoltos = true;
	}
}

atualizarContador();

setInterval(atualizarContador, 1000);

function soltarConfetes(){

	for(let i = 0; i < 100; i++){
		const confete = document.createElement("div");
		confete.classList.add("confete");

		const corAleatoria = Math.floor(Math.random() * coresConfetes.length);
		confete.style.backgroundColor = coresConfetes[corAleatoria];

		const tamanho = Math.random() * 8 + 6;
		confete.style.width = tamanho + "px";
		confete.style.height = tamanho * 1.5 + "px";

		confete.style.left = Math.random() * 100 + "%";

		const rotacao = Math.random() * 360;

		confete.style.transform = `rotate(${rotacao}deg)`;

		areaConfetes.appendChild(confete);

		const atraso = Math.random() * 2;
		confete.style.animationDelay = atraso + "s";
	}
}

function abrirEnvelope(){

    console.log("CLIQUEI NO ENVELOPE! 💌");

    envelope.classList.toggle("aberto");

    if(envelope.classList.contains("aberto")){

        console.log("O ENVELOPE ESTÁ ABRINDO! 📩");

        somPato.currentTime = 0;

        setTimeout(() => {

            console.log("TENTANDO TOCAR O PATO! 🦆");

            somPato.play();

        }, 800);
        
    }
}
