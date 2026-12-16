import { criarcards } from "./criarcards/cards.js"

const backend = "https://doce-encanto-production-2b82.up.railway.app";

const ajax = new XMLHttpRequest()

ajax.open("GET", `${backend}/doces`);
ajax.send()

function fazer_encomenda() {
    const botao_pedido = document.querySelector('#botao-pedido')
    const mensagem = `Olá! Tenho interesse em fazer uma encomenda.`;

    const link = `https://wa.me/55DDDNUMERO?text=${encodeURIComponent(mensagem)}`;
    botao_pedido.addEventListener('click', () => {
        window.open(link, "_blank");
    });
}

ajax.onload = function () {
    const doces = JSON.parse(this.responseText);
    criarcards(doces)
};