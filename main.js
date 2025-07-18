import { heading } from './components/heading.js'
import { paragraph } from './components/paragraph.js'
import { projectCard } from './components/projectCard.js'
import { list } from './info.js'

const app = document.getElementById('app')

const nameList = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];

// Define o atraso entre cada letra em milissegundos (ex: 100ms)
const delayPerLetter = 2000;

// Itera sobre a lista de nomes e adiciona cada letra com um atraso progressivo
nameList.forEach((element, index) => {
    setTimeout(() => {
        app.appendChild(heading(element));
    }, delayPerLetter * index); // O atraso aumenta para cada letra
});

app.appendChild(heading('Gabriel Mateus – Portfólio'))
app.appendChild(paragraph('Desenvolvedor focado em backend e arquitetura limpa.'))

list.forEach((l) => {
  app.appendChild(projectCard(l))
})