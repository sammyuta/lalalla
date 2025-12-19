function validarFormulario(event) {
    const nome = document.forms["formCadastro"]["nome"].value;
    const email = document.forms["formCadastro"]["email"].value;
    if (nome.trim() === "") {
        alert("Por favor, preencha o campo Nome.");
        event.preventDefault(); 
        return false;
    }

    if (email.indexOf("@") === -1) {
        alert("Por favor, insira um e-mail válido.");
        event.preventDefault();
        return false;
    }
    return true;
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.forms["formCadastro"];
    if (form) {
        form.onsubmit = validarFormulario;
    }

    const campoCuriosidade = document.getElementById('curiosidade-ajax');
    
    if (campoCuriosidade) {
        const lista = [
            "O rugido de um leão pode ser ouvido a 8km.",
            "Onças são excelentes nadadoras.",
            "Tigres tem a pele listrada, não só o pelo.",
            "Algumas espécies de felinos selvagens comem grama para auxiliar a digestão.",
            "Linces têm tufos nas orelhas que amplificam e direcionam o som.",
            "Jaguares podem imitar sons de presas para atraí-las",
            "Oncas conseguem quebrar cascos de tartarugas com uma única mordida"

        ];

        const item = lista[Math.floor(Math.random() * lista.length)];
        campoCuriosidade.innerHTML = "<strong> </strong> " + item;
    }
});

