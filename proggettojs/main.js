let persona = {
    nome: "Samuel",
    cognome: "Tessari",
    eta: 21,
    presentazione: function () {
        console.log('Ciao sono ' + this.nome + ' ' + this.cognome + ' e ho ' + this.eta + ' anni ');
    }

}
persona.presentazione()