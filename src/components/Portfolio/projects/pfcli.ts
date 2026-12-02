
import p1 from "../../../assets/projects/pfcli/1.webp";
import p10 from "../../../assets/projects/pfcli/10.webp";
import p11 from "../../../assets/projects/pfcli/11.webp";
import p2 from "../../../assets/projects/pfcli/2.webp";
import p3 from "../../../assets/projects/pfcli/3.webp";
import p4 from "../../../assets/projects/pfcli/4.webp";
import p5 from "../../../assets/projects/pfcli/5.webp";
import p6 from "../../../assets/projects/pfcli/6.webp";
import p7 from "../../../assets/projects/pfcli/7.webp";
import p8 from "../../../assets/projects/pfcli/8.webp";
import p9 from "../../../assets/projects/pfcli/9.webp";
import {
	aws,
	css,
	docker,
	html,
	javascript,
	materialui,
	node,
	postgresql,
	react,
	styledComponents,
	typescript,
} from "../skills";

const skills = [
	node,
	react,
	typescript,
	javascript,
	docker,
	aws,
	css,
	styledComponents,
	materialui,
	html,
	postgresql
];

export const enPfcli = {
	id: 'pfcli',
  title: "Points for Special Diet People",
  description: `This is a web application that provides a platform for registering establishments and their associated data, including their geographic coordinates through a map, and their products related to different categories for people with food intolerances (such as celiacs, lactose intolerants, and diabetics).\n\n

	The main screen of the system is a map that starts at the user's current location and searches for all available establishments within a 10 km radius, displaying their image and name with a marker on the map. When an establishment is clicked, its most important data, such as its address, email, telephone numbers, name, and all of its products, is loaded into a modal for the user to view.\n\n
	
	The application features a filter function that allows the user to filter products based on categories, ensuring that only suitable products are displayed. The filter is saved in local storage for easy access in the future.\n\n
	
	The project leverages advanced technologies such as React JS and Node.js to ensure good performance and a smooth user experience. Additionally, the use of TypeScript helps maintain code quality, making it easier to maintain and allowing for future development.`,
	images: [
    { src: p1, alt: "Localimentos sign-in form beside a café interior" },
    { src: p2, alt: "Localimentos welcome page with options to register a business or open the map" },
    { src: p3, alt: "Product catalog with photos, prices, and actions on each product card" },
    { src: p4, alt: "Business registration form with a place to upload a photo" },
    { src: p5, alt: "Business registration fields and a map for locating the address" },
    { src: p6, alt: "Address confirmation with a map marker, address fields, and a save button" },
    { src: p7, alt: "Product registration form with photo, price, and category fields" },
    { src: p8, alt: "Product category management table with editing actions" },
    { src: p9, alt: "Map with photo markers for nearby businesses" },
    { src: p10, alt: "Desktop view of a business with contact details, dietary filters, and a product list" },
    { src: p11, alt: "Mobile view of a business with contact details above the dietary filters and products" },
  ],
  skills,
};

export const ptPfcli = {
	id: 'pfcli',
  title: "Pontos para Pessoas com Dietas Especiais",
  description: `Esta é uma aplicação web que fornece uma plataforma para registrar estabelecimentos e seus dados, incluindo suas coordenadas geográficas através de um mapa e também os seus produtos, que são relacionados a diferentes categorias para pessoas com intolerância alimentar (como celíacos, intolerantes à lactose e diabéticos).\n\n

	A tela principal do sistema é um mapa que começa na localização atual do usuário e procura por todos os estabelecimentos disponíveis dentro de um raio de 10 km, exibindo sua imagem e nome com um marcador no mapa. Quando um estabelecimento é clicado, seus dados mais importantes, como endereço, e-mail, números de telefone, nome e todos os seus produtos, são carregados em um modal para que o usuário possa visualizá-los.\n\n
	
	A aplicação possui uma função de filtro que permite ao usuário filtrar produtos com base nas categorias, garantindo que apenas produtos adequados sejam exibidos. O filtro é salvo no armazenamento local para manter a preferência do usuário pro futuro.\n\n
	
	O projeto aproveita tecnologias avançadas, como React JS e Node.js, para garantir uma boa performance e uma experiência de usuário suave. Além disso, o uso do TypeScript ajuda a manter a qualidade do código, tornando mais fácil de manter e permitindo futuros desenvolvimentos.`,
	images: [
    { src: p1, alt: "Formulário de login do Localimentos ao lado de uma foto de cafeteria" },
    { src: p2, alt: "Página inicial do Localimentos com opções para cadastrar um estabelecimento ou abrir o mapa" },
    { src: p3, alt: "Catálogo com fotos, preços e ações em cada cartão de produto" },
    { src: p4, alt: "Formulário de cadastro de estabelecimento com campo para enviar uma foto" },
    { src: p5, alt: "Campos de cadastro do estabelecimento e mapa para localizar o endereço" },
    { src: p6, alt: "Confirmação do endereço com marcador no mapa, campos de endereço e botão de salvar" },
    { src: p7, alt: "Formulário de cadastro de produto com campos de foto, preço e categoria" },
    { src: p8, alt: "Tabela de gerenciamento de categorias de produtos com ações de edição" },
    { src: p9, alt: "Mapa com marcadores com fotos de estabelecimentos próximos" },
    { src: p10, alt: "Visualização em computador de um estabelecimento com contatos, filtros alimentares e lista de produtos" },
    { src: p11, alt: "Visualização móvel de um estabelecimento com contatos acima dos filtros alimentares e produtos" },
  ],
  skills,
}