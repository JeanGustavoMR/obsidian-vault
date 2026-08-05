const pessoas = [
    { nome: "João", idade: 25, cor: "azul", localzacao: "SP" },
    { nome: "Maria", idade: 30, cor: "vermelho", localzacao: "CWB" },
    { nome: "Pedro", idade: 35, cor: "verde", localzacao: "RJ" },
    { nome: "Ana", idade: 40, cor: "roxo", localzacao: "RS" },
    { nome: "Carlos", idade: 45, cor: "preto", localzacao: "SC" }
];

/////////////

const entrada = [
    [0.33, 1, 0.5], // João
    [0.67, 0, 0.33], // Maria
    [1, 0, 0.67], // Pedro
    [0.83, 0, 0.17], // Ana
    [0.5, 0, 0.83] // Carlos
]

/////////////

const categorias = ["premium", "standard", "basic"];

const tenor = [
    [1, 0, 0], // premium
    [0, 1, 0], // standard
    [0, 0, 1], // basic
    [0, 1, 0], // standard
    [0, 0, 1] // basic
]
