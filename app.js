/**
 * Dileta Pastelaria - Caxias do Sul (desde 2008)
 * Cardápio digital & pedido direto via WhatsApp
 */

// WhatsApp oficial da Dileta (celular informado na Receita/prospecção)
const WHATSAPP_PHONE = '5554996178009';

// Catálogo com preços e fotos reais, extraídos do cardápio online oficial
// (dileta.wdelivery.com.br) em 19/08/2026. Ver LEIAME.md para o que é real
// e o que é ilustrativo nesta demonstração.
const PRODUCTS = [
    // === COMBO DO DIA ===
    {
        id: "combo-1",
        name: "Combo Copa + Coca Cola 2 litros",
        category: "combo-do-dia",
        desc: "10 Diletinhos Frango catupiry, 10 Diletinhos de Prestígio preto e 10 salgados empanados. Acompanha Coca 2 litros.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/536480-combo-familia---coca-cola-2-litros---copia.png",
        sizes: [
            { name: "Único", price: 75.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "combo-2",
        name: "Combo Família + Coca Cola 2 litros",
        category: "combo-do-dia",
        desc: "10 Diletinhos Tradicionais, 10 Diletinhos de Choco Mulato e 10 salgados empanados.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/521462_combo-fam-lia-coca-cola-2-litros.png",
        sizes: [
            { name: "Único", price: 75.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "combo-3",
        name: "Combo Brasil + Coca Cola 2 litros",
        category: "combo-do-dia",
        desc: "17 Diletinhos Tradicional, 17 Diletinhos de Chocolate preto e 16 salgados empanados. Acompanha Coca 2 litros.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/536480-combo-familia---coca-cola-2-litros---copia.png",
        sizes: [
            { name: "Único", price: 95.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },

    // === PASTÉIS GOURMET ===
    {
        id: "pg-1",
        name: "Entrevero",
        category: "pasteis-gourmet",
        desc: "Peito de frango, coraçãozinho, bacon em cubos gratinado, calabresa fatiada, picanha grelhada e mussarela. Gratinado com queijo provolone por fora.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391463-entrevero---g--12-x-18cm-.png",
        sizes: [
            { name: "Grande (12 x 18cm)", price: 26.50 },
            { name: "Médio (10 x 15cm)", price: 24.50 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pg-2",
        name: "Paçoca de Pinhão",
        category: "pasteis-gourmet",
        desc: "Pinhão cozido moído, bacon, calabresa, frango, carne bovina, cebola, tempero verde e queijo mussarela.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/500804-pacoca-de-pinhao.png",
        sizes: [
            { name: "Grande (18 x 12cm)", price: 26.50 },
            { name: "Médio (15 x 10cm)", price: 24.50 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pg-3",
        name: "Picanha Alho e Óleo",
        category: "pasteis-gourmet",
        desc: "Picanha, queijo provolone, alcaparras, azeitona, alho, cebola, tomate e palmito.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391464-picanha-alho-e-oleo-g----12-x-18cm-.png",
        sizes: [
            { name: "Grande (12 x 18cm)", price: 29.50 },
            { name: "Médio (15 x 10cm)", price: 27.50 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pg-4",
        name: "Vegetariano",
        category: "pasteis-gourmet",
        desc: "Mussarela, ervilha, milho, palmito, azeitona e champignon.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391465-vegetariano-g----12-x-18cm-.png",
        sizes: [
            { name: "Grande (12 x 18cm)", price: 19.50 },
            { name: "Médio (15 x 10cm)", price: 17.50 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pg-5",
        name: "Brócolis",
        category: "pasteis-gourmet",
        desc: "Brócolis, mussarela, catupiry e molho branco.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391468-brocolis---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 17.50 },
            { name: "Grande (12 x 18cm)", price: 19.50 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pg-6",
        name: "Picanha aos 3 Queijos",
        category: "pasteis-gourmet",
        desc: "Picanha, mussarela, provolone e parmesão.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391470-picanha-aos-3-queijos---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 24.90 },
            { name: "Grande (12 x 18cm)", price: 26.90 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pg-7",
        name: "À Portuguesa",
        category: "pasteis-gourmet",
        desc: "Presunto, mussarela, tomate, palmito, cebola, pimentão, ovo cozido e orégano.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391472-a-portuguesa---g--12-x-18cm-.png",
        sizes: [
            { name: "Grande (12 x 18cm)", price: 21.50 },
            { name: "Médio (15 x 10cm)", price: 19.50 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pg-8",
        name: "Coração",
        category: "pasteis-gourmet",
        desc: "Coração, mussarela, catupiry e tomate.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391473-coracao---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 29.90 },
            { name: "Grande (12 x 18cm)", price: 31.90 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },

    // === PASTÉIS SALGADOS ===
    {
        id: "ps-1",
        name: "Frango com Catupiry",
        category: "pasteis-salgados",
        desc: "Pastel frito recheado com frango e catupiry, massa fininha e crocante.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391475-frango-com-catupiry---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 16.00 },
            { name: "Grande (12 x 18cm)", price: 18.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "ps-2",
        name: "Chester",
        category: "pasteis-salgados",
        desc: "Pastel frito recheado com chester, massa fininha e crocante.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391477-chester---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 16.50 },
            { name: "Grande (12 x 18cm)", price: 18.50 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "ps-3",
        name: "Bacon com Mussarela",
        category: "pasteis-salgados",
        desc: "Pastel frito recheado com bacon e mussarela, massa fininha e crocante.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391479-bacon-com-mussarela---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 20.00 },
            { name: "Grande (12 x 18cm)", price: 22.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "ps-4",
        name: "Siciliana",
        category: "pasteis-salgados",
        desc: "Bacon, mussarela, catupiry e champignon.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391481-siciliana---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 21.90 },
            { name: "Grande (12 x 18cm)", price: 23.90 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "ps-5",
        name: "Calabresa com Mussarela",
        category: "pasteis-salgados",
        desc: "Pastel frito recheado com calabresa e mussarela, massa fininha e crocante.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391483-calabresa-com-mussarela---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 17.90 },
            { name: "Grande (12 x 18cm)", price: 19.90 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "ps-6",
        name: "Tradicional",
        category: "pasteis-salgados",
        desc: "Carne moída, tempero verde e ovo.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391485-tradicional---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 14.00 },
            { name: "Grande (12 x 18cm)", price: 16.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "ps-7",
        name: "Carne sem Tempero",
        category: "pasteis-salgados",
        desc: "Pastel frito recheado com carne moída sem tempero, massa fininha e crocante.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391487-carne-sem-tempero---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 14.00 },
            { name: "Grande (12 x 18cm)", price: 16.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "ps-8",
        name: "Strogonoffe de Filé Mignon",
        category: "pasteis-salgados",
        desc: "Filé mignon, mussarela, palha e champignon.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391489-strogonoffe-de-file-mignon---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 28.00 },
            { name: "Grande (12 x 18cm)", price: 30.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "ps-9",
        name: "Frango Desfiado",
        category: "pasteis-salgados",
        desc: "Pastel frito recheado com frango desfiado, massa fininha e crocante.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391493-frango-desfiado---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 12.00 },
            { name: "Grande (12 x 18cm)", price: 14.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "ps-10",
        name: "Dois Queijos",
        category: "pasteis-salgados",
        desc: "Mussarela e catupiry.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391495-dois-queijos---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 17.25 },
            { name: "Grande (12 x 18cm)", price: 18.50 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "ps-11",
        name: "Quatro Queijos",
        category: "pasteis-salgados",
        desc: "Mussarela, catupiry, provolone e parmesão.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391497-quatro-queijos---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 18.00 },
            { name: "Grande (12 x 18cm)", price: 20.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "ps-12",
        name: "Milho e Mussarela",
        category: "pasteis-salgados",
        desc: "Pastel frito recheado com milho e mussarela, massa fininha e crocante.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391499-milho-e-mussarela---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 15.00 },
            { name: "Grande (12 x 18cm)", price: 17.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "ps-13",
        name: "Palmito e Mussarela",
        category: "pasteis-salgados",
        desc: "Pastel frito recheado com palmito e mussarela, massa fininha e crocante.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391501-palmito-e-mussarela---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 15.00 },
            { name: "Grande (12 x 18cm)", price: 17.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "ps-14",
        name: "Pizza",
        category: "pasteis-salgados",
        desc: "Presunto, mussarela, tomate e orégano.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391503-pizza---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 18.50 },
            { name: "Grande (12 x 18cm)", price: 20.50 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },

    // === PASTÉIS DOCES ===
    {
        id: "pd-1",
        name: "Choco Branco",
        category: "pasteis-doces",
        desc: "Pastel doce recheado com chocolate branco, frito na hora.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391505-choco-branco---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 18.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pd-2",
        name: "Prestígio Branco",
        category: "pasteis-doces",
        desc: "Pastel doce recheado com chocolate branco e coco, estilo prestígio.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391506-prestigio-branco---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 20.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pd-3",
        name: "Prestígio Preto",
        category: "pasteis-doces",
        desc: "Pastel doce recheado com chocolate preto e coco, estilo prestígio.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391507-prestigio-preto---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 20.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pd-4",
        name: "Banana com Mussarela",
        category: "pasteis-doces",
        desc: "Banana, chocolate branco, mussarela, leite condensado e canela.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391508-banana-com-mussarela---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 16.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pd-5",
        name: "Chocolate Preto",
        category: "pasteis-doces",
        desc: "Pastel doce recheado com chocolate preto, frito na hora.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391509-chocolate-preto---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 18.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pd-6",
        name: "Chocolate Mulato",
        category: "pasteis-doces",
        desc: "Chocolate branco e chocolate preto.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391510-chocolate-mulato---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 18.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pd-7",
        name: "Nozes Branco",
        category: "pasteis-doces",
        desc: "Chocolate branco e nozes.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391513-nozes-branco---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 23.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pd-8",
        name: "Nozes Preto",
        category: "pasteis-doces",
        desc: "Chocolate preto e nozes.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391514-nozes-preto---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 23.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pd-9",
        name: "Romeu e Julieta",
        category: "pasteis-doces",
        desc: "Goiabada, chocolate branco e mussarela.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391515-romeu-e-julieta---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 16.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },

    // === PASTÉIS DOCES ESPECIAIS ===
    {
        id: "pde-1",
        name: "Dilicius",
        category: "pasteis-doces-especiais",
        desc: "Chocolate branco, nozes, coco e cereja.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391516-dilicius---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 22.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pde-2",
        name: "Amore Mio",
        category: "pasteis-doces-especiais",
        desc: "Doce de leite, fios de ovos, cereja e mussarela.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391517-amore-mio---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 15.50 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pde-3",
        name: "Sensação",
        category: "pasteis-doces-especiais",
        desc: "Creme de morango e chocolate preto.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391518-sensacao---m--10-x-15cm-.png",
        sizes: [
            { name: "Médio (10 x 15cm)", price: 21.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },

    // === ROCCA DE FIAR (congelados para casa) ===
    {
        id: "rocca-1",
        name: "Enroladinho de Salsicha",
        category: "rocca-de-fiar",
        desc: "Salgados empanados congelados, caixa com 25 unidades.",
        img: "assets/rocca-generico.jpg",
        sizes: [
            { name: "Caixa c/ 25 un.", price: 25.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "rocca-2",
        name: "Coxinha de Frango com Catupiry",
        category: "rocca-de-fiar",
        desc: "Salgados empanados congelados, caixa com 25 unidades.",
        img: "assets/rocca-generico.jpg",
        sizes: [
            { name: "Caixa c/ 25 un.", price: 31.25 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "rocca-3",
        name: "Bolinha de Três Queijos",
        category: "rocca-de-fiar",
        desc: "Salgados empanados congelados, caixa com 25 unidades.",
        img: "assets/rocca-generico.jpg",
        sizes: [
            { name: "Caixa c/ 25 un.", price: 25.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "rocca-4",
        name: "Bolinha de Bacon",
        category: "rocca-de-fiar",
        desc: "Salgados empanados congelados, caixa com 25 unidades.",
        img: "assets/rocca-generico.jpg",
        sizes: [
            { name: "Caixa c/ 25 un.", price: 25.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },

    // === PETISCOS ===
    {
        id: "pet-1",
        name: "Aipim",
        category: "petiscos",
        desc: "Porção de aipim frito, crocante por fora e macio por dentro.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/500407-aipim---grande.png",
        sizes: [
            { name: "Grande", price: 16.00 },
            { name: "Médio", price: 14.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pet-2",
        name: "Fritas",
        category: "petiscos",
        desc: "Porção de batata frita crocante.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391528-fritas---media.png",
        sizes: [
            { name: "Média", price: 22.00 },
            { name: "Grande", price: 24.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pet-3",
        name: "Polenta",
        category: "petiscos",
        desc: "Porção de polenta frita, crocante por fora e macia por dentro.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391530-polenta---media--10-unidades-.png",
        sizes: [
            { name: "Média (10 un.)", price: 15.00 },
            { name: "Grande (15 un.)", price: 17.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pet-4",
        name: "Queijo",
        category: "petiscos",
        desc: "Porção de queijo à milanesa, empanado e frito.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391532-queijo---media--12-unidades-.png",
        sizes: [
            { name: "Média (12 un.)", price: 22.00 },
            { name: "Grande (18 un.)", price: 24.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "pet-5",
        name: "Cesto",
        category: "petiscos",
        desc: "Cesto misto de porções fritas da casa.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391534-cesto---medio.png",
        sizes: [
            { name: "Médio", price: 54.00 },
            { name: "Grande", price: 62.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },

    // === SOBREMESAS ===
    {
        id: "sob-1",
        name: "Pastel de Nutella (3 unidades)",
        category: "sobremesas",
        desc: "3 unidades de pastel doce recheado com Nutella.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391536-pastel-de-nutella---3-unidades.png",
        sizes: [
            { name: "3 unidades", price: 10.50 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "sob-2",
        name: "Brigadeiro na Casquinha",
        category: "sobremesas",
        desc: "Brigadeiro cremoso servido na casquinha.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391537-brigadeiro-na-casquinha.png",
        sizes: [
            { name: "Único", price: 17.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "sob-3",
        name: "Churros no Copo (Doce de Leite)",
        category: "sobremesas",
        desc: "Copo de churros crocantes com doce de leite, 6 unidades.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391538-pote-de-churros---6-unidades.png",
        sizes: [
            { name: "6 unidades", price: 14.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "sob-4",
        name: "Churros no Copo (Brigadeiro)",
        category: "sobremesas",
        desc: "Copo de churros crocantes com brigadeiro, 6 unidades.",
        img: "https://s3-sa-east-1.amazonaws.com/delivery-ac/img/files/produtos/shop_144/391538-pote-de-churros---6-unidades.png",
        sizes: [
            { name: "6 unidades", price: 14.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },

    // === BEBIDAS ===
    {
        id: "beb-1",
        name: "Água sem Gás 500ml",
        category: "bebidas",
        desc: "Garrafa de água mineral sem gás, gelada.",
        img: "",
        sizes: [
            { name: "500ml", price: 4.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
    {
        id: "beb-2",
        name: "Água com Gás 500ml",
        category: "bebidas",
        desc: "Garrafa de água mineral com gás, gelada.",
        img: "",
        sizes: [
            { name: "500ml", price: 4.00 },
        ],
        hasCombos: false,
        hasAdicionais: false,
        hasMolhos: false
    },
];

// App State
let cart = JSON.parse(localStorage.getItem('dileta_cart')) || [];
let deliveryType = 'delivery';
let selectedPayment = 'Cartão de Crédito/Débito';
let activeCategory = 'todos';
let searchQuery = '';

// Active Item Customization State
let modalProduct = null;
let modalState = {
    selectedSizeIndex: 0,
    obs: '',
    qty: 1
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    renderCatalog('todos');
    setupEventListeners();
    updateCartUI();
    setupOniraCta();
});

/* Convite da Onira (Widget flutuante de proposta): mesmo comportamento
   usado nos demais projetos de demonstração — aparece perto do topo,
   esmaece de forma persistente ao rolar pro cardápio e some quando o
   carrinho abre. A escolha do visitante fica guardada no navegador. */
function setupOniraCta() {
    const cta = document.getElementById('onira-cta');
    const fechar = document.getElementById('onira-cta-close');
    if (!cta) return;

    if (fechar) {
        fechar.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            cta.style.display = 'none';
            sessionStorage.setItem('dileta_cta_dispensado', 'true');
        });
    }

    if (sessionStorage.getItem('dileta_cta_dispensado') === 'true') {
        return;
    }

    let mostrado = false;

    function mostrarCTA() {
        if (!mostrado) {
            mostrado = true;
            cta.style.display = 'flex';
            if (window.lucide) lucide.createIcons();
        }
    }

    function handleSmartScroll() {
        if (window.scrollY > 50 && !mostrado) {
            mostrarCTA();
        }

        if (!mostrado) return;

        const cartDrawer = document.getElementById('cart-drawer');
        const isCartOpen = cartDrawer && (cartDrawer.classList.contains('active') || cartDrawer.classList.contains('open'));

        cta.classList.toggle('onira-cta-hidden', !!isCartOpen);
        cta.classList.toggle('onira-cta-faded', !isCartOpen && window.scrollY > 150);
    }

    window.addEventListener('scroll', handleSmartScroll, { passive: true });
    setTimeout(mostrarCTA, 1200);
}

// Render Catalog Grid
function renderCatalog(categoryFilter = 'todos') {
    const gridContainer = document.getElementById('menu-grid');
    if (!gridContainer) return;

    gridContainer.innerHTML = '';

    const filteredProducts = PRODUCTS.filter(p => {
        const matchesCategory = categoryFilter === 'todos' || p.category === categoryFilter;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery) || p.desc.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    if (filteredProducts.length === 0) {
        gridContainer.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
                <i data-lucide="search-x" style="width: 48px; height: 48px; color: #9CA3AF; margin-bottom: 12px;"></i>
                <h3 style="font-family: var(--font-heading); font-size: 1.2rem; color: var(--text-dark);">Nenhum item encontrado</h3>
                <p style="color: var(--text-muted-dark); font-size: 0.9rem;">Tente buscar por outro termo ou escolha outra categoria acima.</p>
            </div>
        `;
        if (window.lucide) lucide.createIcons();
        return;
    }

    filteredProducts.forEach(product => {
        const minPrice = Math.min(...product.sizes.map(s => s.price));
        const priceDisplay = minPrice.toFixed(2).replace('.', ',');
        const sizeCount = product.sizes.length;
        const imgHtml = product.img
            ? `<img src="${product.img}" alt="${product.name}" class="card-img" loading="lazy">`
            : `<div class="card-img card-img-placeholder"><i data-lucide="cup-soda"></i></div>`;

        const cardHTML = `
            <div class="menu-card" onclick="window.openCustomizeModal('${product.id}')">
                <div class="card-img-box">
                    ${imgHtml}
                </div>
                <div class="card-body">
                    <h3 class="card-title">${product.name}</h3>
                    <p class="card-desc">${product.desc}</p>

                    <div class="card-bottom">
                        <div>
                            <span class="price-label">${sizeCount > 1 ? 'A partir de:' : 'Valor:'}</span>
                            <div class="price-value">R$ ${priceDisplay}</div>
                        </div>
                        <button type="button" class="btn-add-item" onclick="event.stopPropagation(); window.openCustomizeModal('${product.id}')">
                            <i data-lucide="plus" style="width:16px; height:16px;"></i> Adicionar
                        </button>
                    </div>
                </div>
            </div>
        `;
        gridContainer.insertAdjacentHTML('beforeend', cardHTML);
    });

    if (window.lucide) {
        lucide.createIcons();
    }
}

// ==========================================================================
// ITEM CUSTOMIZATION MODAL FUNCTIONS
// ==========================================================================

window.openCustomizeModal = function(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    modalProduct = product;
    modalState = {
        selectedSizeIndex: 0,
        obs: '',
        qty: 1
    };

    renderModalContent();
    const modalOverlay = document.getElementById('item-modal-overlay');
    if (modalOverlay) {
        modalOverlay.removeAttribute('hidden');
        document.body.style.overflow = 'hidden';
    }
};

window.closeCustomizeModal = function() {
    const modalOverlay = document.getElementById('item-modal-overlay');
    if (modalOverlay) {
        modalOverlay.setAttribute('hidden', '');
        document.body.style.overflow = 'auto';
    }
    modalProduct = null;
};

function renderModalContent() {
    if (!modalProduct) return;

    const imgEl = document.getElementById('modal-img');
    const titleEl = document.getElementById('modal-title');
    const descEl = document.getElementById('modal-desc');
    const optionsContainer = document.getElementById('modal-options-container');
    const qtyNumEl = document.getElementById('modal-qty-num');

    if (imgEl) {
        if (modalProduct.img) {
            imgEl.src = modalProduct.img;
            imgEl.style.display = 'block';
        } else {
            imgEl.style.display = 'none';
        }
    }
    if (titleEl) titleEl.textContent = modalProduct.name;
    if (descEl) descEl.textContent = modalProduct.desc;
    if (qtyNumEl) qtyNumEl.textContent = modalState.qty;

    let html = '';

    // Tamanhos / opções (radio)
    if (modalProduct.sizes && modalProduct.sizes.length > 1) {
        html += `
            <div class="opt-group">
                <div class="opt-group-header">
                    <span class="opt-group-title">Escolha o tamanho</span>
                    <span class="opt-group-badge required">Escolha 1</span>
                </div>
                ${modalProduct.sizes.map((size, idx) => `
                    <label class="opt-item-row">
                        <div class="opt-item-left">
                            <input type="radio" name="modal_size" class="opt-radio" ${modalState.selectedSizeIndex === idx ? 'checked' : ''} onchange="window.modalSelectSize(${idx})">
                            <span>${size.name}</span>
                        </div>
                        <div class="opt-item-price">R$ ${size.price.toFixed(2).replace('.', ',')}</div>
                    </label>
                `).join('')}
            </div>
        `;
    }

    // Observações
    html += `
        <div class="opt-group" style="padding:14px;">
            <label style="display:block; font-size:0.84rem; font-weight:800; color:var(--text-dark); margin-bottom:6px; text-transform:uppercase;">
                Alguma observação?
            </label>
            <textarea id="modal-obs-input" class="opt-obs-textarea" placeholder="Ex: sem cebola, bem passado no óleo, etc." oninput="modalState.obs = this.value">${modalState.obs}</textarea>
        </div>
    `;

    if (optionsContainer) {
        optionsContainer.innerHTML = html;
    }

    updateModalTotal();
    if (window.lucide) lucide.createIcons();
}

window.modalSelectSize = function(index) {
    modalState.selectedSizeIndex = index;
    updateModalTotal();
};

window.modalChangeQty = function(delta) {
    modalState.qty = Math.max(1, modalState.qty + delta);
    const qtyEl = document.getElementById('modal-qty-num');
    if (qtyEl) qtyEl.textContent = modalState.qty;
    updateModalTotal();
};

function calculateModalUnitPrice() {
    if (!modalProduct) return 0;
    const selectedSize = modalProduct.sizes[modalState.selectedSizeIndex] || modalProduct.sizes[0];
    return selectedSize.price;
}

function updateModalTotal() {
    const unitPrice = calculateModalUnitPrice();
    const grandTotal = unitPrice * modalState.qty;
    const btnPriceEl = document.getElementById('modal-btn-price');
    if (btnPriceEl) {
        btnPriceEl.textContent = `R$ ${grandTotal.toFixed(2).replace('.', ',')}`;
    }
}

window.modalConfirmAdd = function() {
    if (!modalProduct) return;

    const selectedSize = modalProduct.sizes[modalState.selectedSizeIndex] || modalProduct.sizes[0];
    const unitPrice = calculateModalUnitPrice();

    const cartItem = {
        cartItemId: 'item_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
        productId: modalProduct.id,
        name: modalProduct.name,
        sizeName: selectedSize.name,
        obs: (modalState.obs || '').trim(),
        unitPrice: unitPrice,
        qty: modalState.qty
    };

    cart.push(cartItem);
    saveCart();
    updateCartUI();
    window.closeCustomizeModal();
    window.openCart();
};

// ==========================================================================
// SHOPPING CART DRAWER FUNCTIONS
// ==========================================================================

function saveCart() {
    localStorage.setItem('dileta_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);

    const cartCountBadges = document.querySelectorAll('.cart-count-badge, #cart-count');
    cartCountBadges.forEach(b => { if (b) b.innerText = totalCount; });

    const totalHeader = document.getElementById('cart-total-header');
    if (totalHeader) totalHeader.innerText = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;

    const subtotalEl = document.getElementById('cart-subtotal');
    if (subtotalEl) subtotalEl.innerText = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;

    const grandTotalEl = document.getElementById('cart-total-price');
    if (grandTotalEl) grandTotalEl.innerText = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;

    const clearBtn = document.getElementById('cart-clear-header');
    if (clearBtn) clearBtn.style.display = cart.length ? 'inline-flex' : 'none';

    const cartItemsContainer = document.getElementById('cart-items-container');
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align:center; padding:40px 20px; color:#A1A1AA;">
                <i data-lucide="shopping-bag" style="width:48px; height:48px; margin-bottom:12px; opacity:0.5;"></i>
                <p style="font-weight:700; color:#FFF; margin-bottom:4px;">Seu carrinho está vazio.</p>
                <p style="font-size:0.85rem;">Escolha seus pastéis e adicione aqui!</p>
            </div>
        `;
        if (window.lucide) lucide.createIcons();
        return;
    }

    cartItemsContainer.innerHTML = cart.map((item, index) => {
        let detailsHtml = '';
        if (item.sizeName) detailsHtml += `<span>• Opção: ${item.sizeName}</span>`;
        if (item.obs) {
            detailsHtml += `<span style="color:#FDE68A;">• Obs: ${item.obs}</span>`;
        }

        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <div class="cart-item-custom-list">
                        ${detailsHtml}
                    </div>
                    <div class="cart-item-price" style="margin-top:6px;">
                        Subtotal: R$ ${(item.unitPrice * item.qty).toFixed(2).replace('.', ',')}
                        <small style="color:#94A3B8;">(${item.qty}x R$ ${item.unitPrice.toFixed(2).replace('.', ',')})</small>
                    </div>
                </div>
                <div class="cart-controls">
                    <button type="button" class="cart-qty-btn" onclick="changeCartQty(${index}, -1)" aria-label="Diminuir">-</button>
                    <span style="font-size:0.88rem; font-weight:800; color:#FFF; min-width:26px; text-align:center;">${item.qty}</span>
                    <button type="button" class="cart-qty-btn" onclick="changeCartQty(${index}, 1)" aria-label="Aumentar">+</button>
                </div>
            </div>
        `;
    }).join('');

    if (window.lucide) lucide.createIcons();
}

window.changeCartQty = function(index, delta) {
    if (cart[index]) {
        cart[index].qty += delta;
        if (cart[index].qty <= 0) {
            cart.splice(index, 1);
        }
        saveCart();
        updateCartUI();
    }
};

window.openCart = function() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (drawer) drawer.classList.add('active', 'open');
    if (overlay) overlay.classList.add('active', 'open');
    document.body.style.overflow = 'hidden';
};

window.closeCart = function() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    if (drawer) drawer.classList.remove('active', 'open');
    if (overlay) overlay.classList.remove('active', 'open');
    document.body.style.overflow = 'auto';
};

// Confirmation Modal to Clear Cart
window.askClearCart = function() {
    if (!cart.length) return;

    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.qty), 0);

    const textEl = document.getElementById('confirm-clear-text');
    if (textEl) {
        textEl.innerHTML = `Você vai remover <strong>${totalCount} ${totalCount === 1 ? 'item' : 'itens'}</strong>, no valor de <strong>R$ ${subtotal.toFixed(2).replace('.', ',')}</strong>.`;
    }

    const modal = document.getElementById('confirm-clear');
    if (modal) {
        modal.removeAttribute('hidden');
    }
};

window.closeClearModal = function() {
    const modal = document.getElementById('confirm-clear');
    if (modal) {
        modal.setAttribute('hidden', '');
    }
};

window.confirmClearCart = function() {
    cart = [];
    saveCart();
    updateCartUI();
    window.closeClearModal();
    showToast('🗑️ Pedido limpo com sucesso!');
};

// Setup Event Listeners
function setupEventListeners() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            renderCatalog(activeCategory);
        });
    }

    const filterPills = document.querySelectorAll('.filter-pill');
    filterPills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            filterPills.forEach(p => p.classList.remove('active'));
            e.target.classList.add('active');
            activeCategory = e.target.getAttribute('data-category');
            renderCatalog(activeCategory);
        });
    });

    const delBtns = document.querySelectorAll('.del-btn');
    const addressBox = document.getElementById('address-box');

    delBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            delBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            deliveryType = btn.getAttribute('data-type');

            if (addressBox) {
                addressBox.style.display = deliveryType === 'retirada' ? 'none' : 'block';
            }
            updateCartUI();
        });
    });

    const payBtns = document.querySelectorAll('.pay-btn');
    payBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            payBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedPayment = btn.getAttribute('data-pay') || 'Cartão de Crédito/Débito';
            const isCash = selectedPayment.toLowerCase().includes('dinheiro');
            const cashBox = document.getElementById('cash-change-box');
            if (cashBox) cashBox.style.display = isCash ? 'block' : 'none';
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCart();
            window.closeCustomizeModal();
            window.closeClearModal();
        }
    });
}

// Send Formatted Order to WhatsApp
function sendWhatsAppOrder() {
    if (cart.length === 0) {
        showToast('⚠️ Adicione ao menos um item ao carrinho antes de finalizar.');
        return;
    }

    const nameInput = document.getElementById('cust-name');
    const addressInput = document.getElementById('cust-address');
    const cashChangeInput = document.getElementById('cash-change-val');

    const name = nameInput ? nameInput.value.trim() : '';
    const address = addressInput ? addressInput.value.trim() : '';
    const cashChange = cashChangeInput ? cashChangeInput.value.trim() : '';

    if (deliveryType === 'delivery' && !address) {
        showToast('⚠️ Por favor, informe seu endereço completo de entrega.');
        if (addressInput) addressInput.focus();
        return;
    }

    const subtotal = cart.reduce((sum, i) => sum + (i.unitPrice * i.qty), 0);

    let msg = `🥟 *NOVO PEDIDO - DILETA PASTELARIA*\n`;
    msg += `------------------------------------\n`;
    msg += `📦 *Tipo:* ${deliveryType === 'delivery' ? '🛵 Tele-Entrega (Caxias do Sul)' : '🛍️ Retirada no Balcão (BR-116, 19055, N. Sra. de Lourdes)'}\n`;
    if (name) msg += `👤 *Cliente:* ${name}\n`;
    if (deliveryType === 'delivery' && address) {
        msg += `🏠 *Endereço:* ${address}\n`;
    }
    msg += `\n*🛒 ITENS DO PEDIDO:*\n`;

    cart.forEach((item, idx) => {
        const itemSum = item.unitPrice * item.qty;
        msg += `${idx + 1}. *${item.qty}x ${item.name}* (${item.sizeName})\n`;
        if (item.obs) {
            msg += `   ├ 📝 *Obs:* ${item.obs}\n`;
        }
        msg += `   └ *Subtotal:* R$ ${itemSum.toFixed(2).replace('.', ',')}\n\n`;
    });

    msg += `------------------------------------\n`;
    msg += `💰 *Subtotal:* R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;
    if (deliveryType === 'delivery') {
        msg += `🛵 *Taxa de Entrega:* a combinar conforme o endereço\n`;
    } else {
        msg += `🛵 *Taxa de Entrega:* Grátis (Retirada no Balcão)\n`;
    }

    msg += `\n💳 *FORMA DE PAGAMENTO:*\n`;
    if (selectedPayment === 'Pix') {
        msg += `⚡ *Pix (Chave / QR Code enviado na confirmação)*\n`;
    } else if (selectedPayment.toLowerCase().includes('dinheiro')) {
        msg += `💵 *Dinheiro* ${cashChange ? `(Troco para R$ ${cashChange})` : '(Sem troco)'}\n`;
    } else {
        msg += `💳 *Cartão de Crédito/Débito (Levar maquininha)*\n`;
    }

    msg += `------------------------------------\n`;
    msg += `⏱️ *Aguardando confirmação do atendente em poucos minutos.*\n`;
    msg += `------------------------------------\n`;
    msg += `_Pedido enviado pelo Site Oficial Dileta Pastelaria_`;

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
}

// Toast Notification
function showToast(message) {
    const existing = document.querySelector('.toast-container');
    if (existing) existing.remove();

    const container = document.createElement('div');
    container.className = 'toast-container';
    container.innerHTML = `<div class="toast-box">${message}</div>`;
    document.body.appendChild(container);

    setTimeout(() => {
        container.remove();
    }, 3200);
}

// Make functions globally available
window.openCart = openCart;
window.closeCart = closeCart;
window.changeCartQty = changeCartQty;
window.sendWhatsAppOrder = sendWhatsAppOrder;
