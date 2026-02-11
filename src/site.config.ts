export const siteConfig = {
	title: "Dra Anahy Ibanhês | Advogada Previdenciária",
	description: "Advocacia especializada em Direito Previdenciário para idosos. Aposentadoria, BPC/LOAS, revisão de benefícios e muito mais. Atendimento humanizado e dedicado.",
	phone: "11 96661-2236",
	whatsapp: "5511966612236",
	logoText: "Dra Anahy Ibanhês",
	oab: "OAB/SP 123.456",
	email: "anahyadv@bol.com.br",
	address: "Av. Sete de Setembro, 1465  sala 34 - Vila Galvao, Guarulhos - SP, 07064-002",
	openingHours: [
		"Mo-Fr 09:00-17:30",
	]
};

export const whatsappConfig = {
	number: "11 96661-2236",
	message: encodeURIComponent("Olá! Gostaria de agendar uma consulta sobre direito previdenciário.")
};

export const getWhatsappLink = () => `https://wa.me/${siteConfig.whatsapp}?text=${whatsappConfig.message}`;

