
import addpost3 from "../../../assets/projects/addpost/3.webp";
import addpost2 from "../../../assets/projects/addpost/empty.webp";
import addpost from "../../../assets/projects/addpost/filled.webp";
import {
	css,
	html,
	javascript,
	react,
	styledComponents,
	typescript,
} from "../skills";

const skills = [
	react,
	typescript,
	javascript,
	css,
	styledComponents,
	html,
];

export const enAddPosts = {
	id: 'addposts',
  title: "Add Posts",
  description: `This project is a modern and intuitive solution for content creation and management, built with the most up-to-date development technologies including React JS, TypeScript, CSS, Styled Components, and HTML. \n\n

	The application allows users to create posts including an image, title, and message, adding them to an organized and easily accessible list. Additionally, users can also remove unwanted posts with a single click on an intuitive button. \n\n
	
	With a responsive interface designed with the best design practices, this project ensures a smooth and satisfying user experience regardless of the device used.`,
	images: [
    { src: addpost2, alt: "Empty post editor above a feed of published items" },
    { src: addpost3, alt: "Feed showing a newly published post with its thumbnail" },
    { src: addpost, alt: "Post editor with an image, title, and message ready to publish" },
  ],
  skills,
};

export const ptAddPosts = {
	id: 'addposts',
  title: "Add Posts",
  description: `Este projeto é uma solução moderna e intuitiva para a criação e gerenciamento de conteúdo, construída com as tecnologias de desenvolvimento mais atualizadas, incluindo React JS, TypeScript, CSS, Styled Components e HTML. \n\n

	A aplicação permite que os usuários cadastrem posts, incluindo uma imagem, um título e uma mensagem, adicionando-os a uma lista organizada e facilmente acessível. Além disso, os usuários também podem remover posts indesejados com um único clique em um botão intuitivo.\n\n
	
	Com uma interface responsiva e desenvolvida com as melhores práticas de design, este projeto garante uma experiência do usuário fluida e satisfatória, independentemente do dispositivo utilizado.`,
	images: [
    { src: addpost2, alt: "Editor de postagem vazio acima de uma lista de itens publicados" },
    { src: addpost3, alt: "Lista com uma nova postagem publicada e sua miniatura" },
    { src: addpost, alt: "Editor de postagem com imagem, título e mensagem prontos para publicação" },
  ],
  skills,
}