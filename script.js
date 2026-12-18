const form = document.querySelector("#reserva");
const nome = document.querySelector("#nome");
const telefone = document.querySelector("#telefone");
const data = document.querySelector("#data");
const horario = document.querySelector("#horario");
const pessoas = document.querySelector("#pessoas");
const area = document.querySelector("#area");
const especifique = document.querySelector("#especifique");
const aviso = document.querySelector("#aviso")

const campos = [nome, telefone, data, horario, pessoas, area, especifique]

function erro(campo, texto) {
    campo.classList.add("erro");
    aviso.className = "msg-erro";
    aviso.textContent = texto;
}

form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    for (let i = 0; i < campos.length; i++) {
        campos[i].classList.remove("erro")
    }

    aviso.className = "";
    aviso.textContent = "";

    const partes = data.value.trim().split("/");
    const dia = Number(partes[0]);
    const mes = Number(partes[1]);
    const ano = Number(partes[2]);

    const dataReserva = new Date(ano, mes - 1, dia);
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const hm = horario.value.trim().split(":");
    const minutos = Number(hm[0]) * 60 + Number(hm[1]);

    const qtd = Number(pessoas.value.trim())

    if (nome.value.trim() === "") {
        erro(nome, "Nome: informe o seu nome.");
    } 
    
    else if (nome.value.trim().length < 3) {
        erro(nome, "Nome: precisa de no mínimo 3 caracteres.");
    }
     else if (telefone.value.trim() === "") {
        erro(telefone, "Telefone: informe o telefone.");
    }
    
    else if (!/^\(\d{2}\) \d{5}-\d{4}$/.test(telefone.value.trim())) {
        erro(telefone, "Telefone: use o formato (99) 99999-9999.");
    } 
    
    else if (data.value.trim() === "") {
        erro(data, "Data da reserva: informe a data.");
    } 
    
    else if (!/^\d{2}\/\d{2}\/\d{4}$/.test(data.value.trim())) {
        erro(data, "Data da reserva: use o formato dd/mm/aaaa.");
    } 
    
    else if (dataReserva.getDate() !== dia || dataReserva.getMonth() !== mes - 1) {
        erro(data, "Data da reserva: essa data não existe.");
    } 
    
    else if (dataReserva < hoje) {
        erro(data, "Data da reserva: não pode ser no passado.");
    } 
    
    else if (horario.value.trim() === "") {
        erro(horario, "Horário: informe o horário.");
    }
    
    else if (!/^\d{2}:\d{2}$/.test(horario.value.trim())) {
        erro(horario, "Horário: use o formato HH:MM.");
    } 
    
    else if (minutos < 11 * 60 || minutos > 23 * 60) {
        erro(horario, "Horário: precisa estar entre 11:00 e 23:00.");
    }
    
    else if (pessoas.value.trim() === "") {
        erro(pessoas, "Número de pessoas: informe a quantidade.");
    }
    
    else if (isNaN(qtd) || !Number.isInteger(qtd)) {
        erro(pessoas, "Número de pessoas: digite um número inteiro.");
    } 
    else if (qtd < 1 || qtd > 20) {
        erro(pessoas, "Número de pessoas: deve ser de 1 a 20.");
    }
    
    else if (area.value === "") {
        erro(area, "Área: escolha uma opção.");
    }
    
    else if (area.value === "Outro" && especifique.value.trim() === "") {
        erro(especifique, "Especifique: obrigatório quando a área é Outro.");
    }
    
    else {
        aviso.className = "sucesso";
        aviso.textContent = "Reserva feita, " + nome.value.trim() + "!";
    }
})
