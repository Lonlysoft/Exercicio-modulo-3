class Aluno{
	nome: string;
	idade: number;
	curso: string;
	constructor(nome:string, idade:number, curso:string){
		this.nome = nome;
		this.idade = idade;
		this.curso = curso;
	}
	apresentar:string(){
		return `O aluno ${this.nome} está no curso ${this.curso}`;
	}
}