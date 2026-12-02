
import photobynani from "../../../assets/projects/bynani/1.webp";
import photobynani2 from "../../../assets/projects/bynani/2.webp";
import photobynani3 from "../../../assets/projects/bynani/3.webp";
import photobynani4 from "../../../assets/projects/bynani/4.webp";
import photobynani5 from "../../../assets/projects/bynani/5.webp";
import {
	bootstrap,
	css,
	html,
	javascript,
	jquery,
	laravel,
	php,
	postgresql,
} from "../skills";

const skills = [
	laravel,
	php,
	javascript,
	jquery,
	css,
	bootstrap,
	html,
	postgresql,
];

export const enByNani = {
	id: "bynani",
  title: "ByNani",
  description: `Discover the Art: The section dedicated to showcasing the craftswoman allows customers to learn about the passion and history behind the felt dolls, offering them a unique and authentic view of the products.\n\n

	Customized Products: The product section displays all the available options for sale, including the possibility of customization to meet the needs of customers.\n\n
	
	Efficient Communication: The contact form was built using updated web technologies to ensure quick and efficient communication with customers.\n\n
	
	Intuitive Platform: The felt doll sales website is an intuitive platform that allows customers to learn about the products, customization, and art behind the making, offering a unique and efficient shopping experience.`,
  images: [
    { src: photobynani, alt: "ByNani home page with a felt doll banner and an introduction to the artisan" },
    { src: photobynani2, alt: "Artisan profile with questions and answers about her work" },
    { src: photobynani3, alt: "Product comparison section with a photo of a felt doll" },
    { src: photobynani4, alt: "Contact form with fields for name, address, email, and message" },
    { src: photobynani5, alt: "Contact form followed by social media links" },
  ],
  skills,
};

export const ptByNani = {
	id: "bynani",
  title: "ByNani",
  description: `Conheça a arte: A seção dedicada à apresentação da artesã permite aos clientes conhecerem a paixão e a história por trás das bonecas de feltro, oferecendo-lhes uma visão única e autêntica sobre os produtos.\n\n

	Produtos personalizados: A seção de produtos apresenta todas as opções disponíveis para venda, incluindo a possibilidade de personalização para atender às necessidades dos clientes.\n\n
	
	Comunicação eficiente: O formulário de contato foi construído com tecnologias web atualizadas para garantir uma comunicação rápida e eficiente com os clientes.\n\n
	
	Plataforma intuitiva: O site de venda de bonecas de feltro é uma plataforma intuitiva que permite aos clientes conhecerem os produtos, personalizações e arte por trás da confecção, oferecendo uma experiência de compra única e eficiente.`,
	images: [
    { src: photobynani, alt: "Página inicial da ByNani com destaque para uma boneca de feltro e apresentação da artesã" },
    { src: photobynani2, alt: "Perfil da artesã com perguntas e respostas sobre o trabalho dela" },
    { src: photobynani3, alt: "Seção de diferenças entre produtos com a foto de uma boneca de feltro" },
    { src: photobynani4, alt: "Formulário de contato com campos de nome, endereço, e-mail e mensagem" },
    { src: photobynani5, alt: "Formulário de contato seguido por links de redes sociais" },
  ],
  skills,
}