export class Person {
    constructor(nome){
        this.nome = nome;
    }

    sayMyName(){
        return `Meu nome é ${this.nome}`;
    }
}