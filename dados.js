// Catálogo de cidades. Cada linha: id, nome, país, lat, lon, miniatura 3D, pontos históricos.
// Cada ponto: nome, época, por que vale a visita.
const CIDADES = [
["lisboa","Lisboa","Portugal",38.7223,-9.1393,"belem",[
 ["Torre de Belém","1514–1519","Forte manuelino que guardava a entrada do Tejo na era das navegações."],
 ["Mosteiro dos Jerônimos","séc. XVI","Erguido com a riqueza das especiarias. Guarda o túmulo de Vasco da Gama."],
 ["Castelo de São Jorge","séc. XI","Fortaleza moura tomada por Afonso Henriques em 1147, no alto da cidade."],
 ["Sé de Lisboa","a partir de 1147","A igreja mais antiga da cidade, sobrevivente de vários terremotos."],
 ["Praça do Comércio","após 1755","Símbolo da Lisboa pombalina, refeita depois do grande terremoto."]]],
["porto","Porto","Portugal",41.1496,-8.6110,"ponte",[
 ["Ponte Dom Luís I","1886","Arco de ferro de dois andares sobre o Douro, projeto de Théophile Seyrig."],
 ["Ribeira","origem medieval","Casario colorido à beira do rio, no centro declarado Patrimônio Mundial."],
 ["Torre dos Clérigos","1763","Torre barroca de Nicolau Nasoni, com mais de 200 degraus até o topo."],
 ["Estação de São Bento","1916","Cerca de 20 mil azulejos contam a história de Portugal no saguão."],
 ["Igreja de São Francisco","séc. XIV","Gótica por fora, coberta de talha dourada por dentro."]]],
["sintra","Sintra","Portugal",38.7979,-9.3904,"castelo",[
 ["Palácio da Pena","séc. XIX","Palácio romântico e colorido de Fernando II no alto da serra."],
 ["Castelo dos Mouros","séculos VIII–IX","Muralhas que serpenteiam a montanha, com vista até o mar."],
 ["Quinta da Regaleira","1904–1910","Jardins simbólicos, grutas e o famoso poço iniciático."],
 ["Palácio Nacional de Sintra","séculos XV–XVI","Residência real reconhecida pelas duas chaminés cônicas."]]],
["coimbra","Coimbra","Portugal",40.2033,-8.4103,"vila",[
 ["Universidade de Coimbra","1290","Uma das mais antigas da Europa, instalada no antigo palácio real."],
 ["Biblioteca Joanina","1717–1728","Biblioteca barroca onde morcegos ajudam a proteger os livros dos insetos."],
 ["Sé Velha","séc. XII","Catedral românica com cara de fortaleza, da época da Reconquista."]]],
["madri","Madri","Espanha",40.4168,-3.7038,"palacio",[
 ["Palácio Real","1738–1764","Construído no lugar do antigo alcázar, destruído por um incêndio em 1734."],
 ["Plaza Mayor","1619","Praça dos Áustrias que recebeu mercados, touradas e julgamentos."],
 ["Museu do Prado","1819","Velázquez, Goya e Bosch vindos da coleção real espanhola."],
 ["Templo de Debod","séc. II a.C.","Templo egípcio doado à Espanha e remontado pedra por pedra."],
 ["Puerta de Alcalá","1778","Arco neoclássico mandado erguer por Carlos III."]]],
["barcelona","Barcelona","Espanha",41.3874,2.1686,"sagrada",[
 ["Sagrada Família","desde 1882","A basílica de Gaudí, em obras há mais de um século."],
 ["Catedral e Bairro Gótico","séculos XIII–XV","Ruas medievais sobre a antiga cidade romana de Barcino."],
 ["Park Güell","1900–1914","Condomínio que não deu certo e virou o jardim mais famoso de Gaudí."],
 ["Casa Batlló","1904–1906","Fachada de Gaudí com varandas que lembram ossos e máscaras."],
 ["Santa Maria del Mar","1329–1383","Gótico catalão erguido pelo povo do bairro portuário."]]],
["sevilha","Sevilha","Espanha",37.3891,-5.9845,"campanile",[
 ["Catedral e Giralda","séculos XII–XVI","Imensa catedral gótica com o minarete almóada como campanário."],
 ["Real Alcázar","a partir do séc. X","Palácio mudéjar ainda usado pela família real espanhola."],
 ["Plaza de España","1929","Semicírculo de tijolo e azulejo feito para a Exposição Ibero-Americana."],
 ["Torre del Oro","c. 1220","Torre de vigia almóada que controlava o rio Guadalquivir."]]],
["granada","Granada","Espanha",37.1773,-3.5986,"castelo",[
 ["Alhambra","a partir de 1238","Cidade-palácio dos sultões nasridas. Compre a entrada com antecedência."],
 ["Generalife","séc. XIV","Jardins e fontes de verão dos reis de Granada."],
 ["Albaicín","época moura","Bairro de ladeiras com a melhor vista da Alhambra."],
 ["Capela Real","1505–1517","Túmulo dos Reis Católicos, Isabel e Fernando."]]],
["toledo","Toledo","Espanha",39.8628,-4.0273,"castelo",[
 ["Catedral de Toledo","1226–1493","Obra-prima do gótico espanhol, com telas de El Greco na sacristia."],
 ["Sinagoga del Tránsito","séc. XIV","Herança da comunidade judaica medieval, hoje museu sefardita."],
 ["Alcázar de Toledo","séc. XVI","Fortaleza no ponto mais alto da cidade, hoje museu militar."]]],
["paris","Paris","França",48.8566,2.3522,"eiffel",[
 ["Torre Eiffel","1887–1889","Feita para a Exposição Universal e pensada para durar só 20 anos."],
 ["Notre-Dame","1163–1345","Catedral gótica reaberta em 2024, depois do incêndio de 2019."],
 ["Museu do Louvre","fortaleza de 1190","De castelo a palácio real e, desde 1793, museu aberto ao público."],
 ["Sainte-Chapelle","1248","Quinze vitrais gigantes criados para guardar relíquias da realeza."],
 ["Arco do Triunfo","1806–1836","Encomenda de Napoleão após Austerlitz, com vista para doze avenidas."]]],
["lyon","Lyon","França",45.7640,4.8357,"catedral",[
 ["Teatros romanos de Fourvière","c. 15 a.C.","Restos de Lugdunum, capital das Gálias, ainda usados em festivais."],
 ["Vieux Lyon e as traboules","séculos XV–XVI","Bairro renascentista com passagens secretas entre os prédios."],
 ["Catedral Saint-Jean","séculos XII–XV","Tem um relógio astronômico documentado desde o séc. XIV."],
 ["Basílica de Fourvière","fim do séc. XIX","Santuário coberto de mosaicos no alto da colina."]]],
["nice","Nice","França",43.7102,7.2620,"vila",[
 ["Colina do Castelo","até 1706","A fortaleza foi arrasada por Luís XIV. Ficou a vista da baía."],
 ["Vieux Nice","séculos XVI–XVIII","Ruelas de influência italiana, de quando a cidade era da Casa de Saboia."],
 ["Arenas de Cimiez","época romana","Anfiteatro e termas da antiga Cemenelum."]]],
["avignon","Avignon","França",43.9493,4.8055,"castelo",[
 ["Palácio dos Papas","séc. XIV","Residência dos papas quando a corte pontifícia deixou Roma."],
 ["Pont Saint-Bénézet","séc. XII","A ponte da cantiga, com só quatro arcos restantes."],
 ["Pont du Gard","séc. I","Aqueduto romano de três andares, a cerca de 25 km."]]],
["estrasburgo","Estrasburgo","França",48.5734,7.7521,"catedral",[
 ["Catedral de Estrasburgo","até 1439","Com 142 m, foi o edifício mais alto do mundo por mais de 200 anos."],
 ["Petite France","séculos XVI–XVII","Casas de enxaimel onde viviam curtidores e moleiros."],
 ["Ponts Couverts","séc. XIII","Pontes e torres que defendiam os canais da cidade."]]],
["londres","Londres","Reino Unido",51.5074,-0.1278,"bigben",[
 ["Torre de Londres","a partir de 1066","Fortaleza de Guilherme, o Conquistador. Foi palácio, prisão e cofre das joias."],
 ["Abadia de Westminster","a partir do séc. XI","Palco das coroações britânicas desde 1066."],
 ["Parlamento e Big Ben","1859","A torre do relógio mais famosa do mundo, às margens do Tâmisa."],
 ["Catedral de São Paulo","1675–1710","Obra de Christopher Wren depois do Grande Incêndio de 1666."],
 ["Museu Britânico","1753","Pedra de Roseta e esculturas do Partenon."]]],
["edimburgo","Edimburgo","Reino Unido",55.9533,-3.1883,"castelo",[
 ["Castelo de Edimburgo","a partir do séc. XII","Fortaleza sobre um vulcão extinto, com as joias da coroa escocesa."],
 ["Royal Mile","medieval","Rua que liga o castelo ao palácio, cheia de becos chamados closes."],
 ["Palácio de Holyrood","séculos XVI–XVII","Residência oficial na Escócia, ligada a Maria Stuart."],
 ["Greyfriars Kirkyard","séc. XVI","Cemitério histórico do cachorrinho Bobby."]]],
["york","York","Reino Unido",53.9600,-1.0873,"catedral",[
 ["York Minster","séculos XIII–XV","Uma das maiores catedrais góticas do norte da Europa."],
 ["Muralhas de York","romanas e medievais","Mais de 3 km de caminhada sobre a cidade antiga."],
 ["The Shambles","medieval","Rua de açougueiros com casas tortas que quase se tocam."]]],
["dublin","Dublin","Irlanda",53.3498,-6.2603,"vila",[
 ["Trinity College e o Livro de Kells","1592 e c. 800","Manuscrito iluminado por monges e uma biblioteca monumental."],
 ["Castelo de Dublin","1204","Sede do poder inglês na Irlanda por sete séculos."],
 ["Kilmainham Gaol","1796","Prisão onde foram executados líderes do levante de 1916."],
 ["Catedral de São Patrício","séc. XIII","A maior igreja da Irlanda. Jonathan Swift foi deão aqui."]]],
["bruxelas","Bruxelas","Bélgica",50.8503,4.3517,"campanile",[
 ["Grand-Place","após 1695","Casas das guildas refeitas em poucos anos depois do bombardeio francês."],
 ["Catedral de São Miguel e Santa Gúdula","séculos XIII–XVI","Gótico brabantino usado nas cerimônias reais."],
 ["Manneken Pis","1619","Fonte minúscula que virou símbolo do humor da cidade."],
 ["Atomium","1958","Cristal de ferro ampliado, feito para a Exposição Universal."]]],
["bruges","Bruges","Bélgica",51.2093,3.2247,"campanile",[
 ["Belfort","séculos XIII–XV","Campanário de 83 m com 366 degraus sobre a praça do mercado."],
 ["Igreja de Nossa Senhora","séculos XIII–XV","Guarda uma Madona de Michelangelo."],
 ["Beguinaria","1245","Casas brancas onde viviam as beguinas, em volta de um jardim."],
 ["Basílica do Sangue Sagrado","séc. XII","Capela dupla com uma relíquia trazida, diz a tradição, das Cruzadas."]]],
["amsterda","Amsterdã","Países Baixos",52.3676,4.9041,"moinho",[
 ["Casa de Anne Frank","1942–1944","O esconderijo onde o diário foi escrito. Ingressos só pela internet."],
 ["Canais do séc. XVII","séc. XVII","Anel planejado no Século de Ouro, hoje Patrimônio Mundial."],
 ["Rijksmuseum","prédio de 1885","A Ronda Noturna de Rembrandt e quatro obras de Vermeer."],
 ["Oude Kerk","séc. XIV","O edifício mais antigo da cidade."],
 ["Palácio Real","1655","Nasceu como prefeitura, apoiado em milhares de estacas."]]],
["berlim","Berlim","Alemanha",52.5200,13.4050,"brandenburgo",[
 ["Portão de Brandemburgo","1788–1791","Ficou isolado pelo Muro e virou símbolo da reunificação."],
 ["Reichstag","1894","Parlamento com a cúpula de vidro de Norman Foster. A visita exige reserva."],
 ["East Side Gallery","1990","Mais de 1 km do Muro de Berlim pintado por artistas."],
 ["Memorial do Holocausto","2005","2.711 blocos de concreto no centro da cidade."],
 ["Checkpoint Charlie","1961–1990","Passagem entre os setores americano e soviético na Guerra Fria."]]],
["munique","Munique","Alemanha",48.1351,11.5820,"catedral",[
 ["Marienplatz","desde 1158","Coração da cidade, com o carrilhão da Nova Prefeitura."],
 ["Frauenkirche","1468–1488","Catedral de duas torres com cúpulas verdes."],
 ["Residenz","a partir de 1385","Palácio urbano dos governantes da Baviera."],
 ["Memorial de Dachau","1933–1945","O primeiro campo de concentração nazista, a cerca de 20 km."]]],
["colonia","Colônia","Alemanha",50.9375,6.9603,"catedral",[
 ["Catedral de Colônia","1248–1880","Levou mais de 600 anos para ficar pronta. Suas torres têm 157 m."],
 ["Groß St. Martin","séculos XII–XIII","Igreja românica que marca o perfil da cidade velha."],
 ["Ponte Hohenzollern","1911","Ponte ferroviária coberta por milhares de cadeados."]]],
["dresden","Dresden","Alemanha",51.0504,13.7373,"cupula",[
 ["Frauenkirche","1743","Destruída em 1945 e reaberta em 2005, com pedras originais escurecidas."],
 ["Zwinger","1710–1728","Conjunto barroco com a Madona Sistina de Rafael."],
 ["Semperoper","1841","Ópera reconstruída duas vezes, onde Wagner e Strauss estrearam obras."]]],
["zurique","Zurique","Suíça",47.3769,8.5417,"vila",[
 ["Grossmünster","séculos XII–XIII","Igreja onde Zuínglio iniciou a Reforma suíça."],
 ["Fraumünster","fundada em 853","Abadia conhecida pelos vitrais de Marc Chagall."],
 ["Lindenhof","época romana","Mirante no lugar do antigo forte de Turicum."]]],
["lucerna","Lucerna","Suíça",47.0502,8.3093,"ponte",[
 ["Ponte da Capela","séc. XIV","Ponte coberta de madeira, refeita em parte após o incêndio de 1993."],
 ["Monumento do Leão","1821","Homenagem à Guarda Suíça morta em Paris em 1792."],
 ["Muralha Musegg","séculos XIV–XV","Torres medievais abertas à visita na parte quente do ano."]]],
["berna","Berna","Suíça",46.9480,7.4474,"campanile",[
 ["Zytglogge","séc. XIII","Torre do relógio com figuras que se movem antes de cada hora."],
 ["Cidade Velha","fundada em 1191","Quilômetros de arcadas medievais, Patrimônio Mundial."],
 ["Casa de Einstein","1903–1905","Apartamento onde ele morava quando criou a relatividade."],
 ["Catedral de Berna","a partir de 1421","A torre de igreja mais alta da Suíça."]]],
["genebra","Genebra","Suíça",46.2044,6.1432,"vila",[
 ["Catedral de São Pedro","a partir de 1160","A igreja de João Calvino, com sítio arqueológico embaixo."],
 ["Muro dos Reformadores","1909","Estátuas gigantes dos líderes da Reforma."],
 ["Palácio das Nações","anos 1930","Feito para a Liga das Nações, hoje sede europeia da ONU."]]],
["viena","Viena","Áustria",48.2082,16.3738,"palacio",[
 ["Palácio de Schönbrunn","séc. XVIII","Residência de verão dos Habsburgo, com mais de 1.400 cômodos."],
 ["Catedral de Santo Estêvão","séculos XII–XVI","Telhado de azulejos coloridos e torre de 136 m."],
 ["Hofburg","a partir do séc. XIII","Centro do poder do império por mais de seis séculos."],
 ["Belvedere","1723","Palácio barroco que guarda O Beijo, de Klimt."],
 ["Ópera Estatal","1869","Inaugurada com Don Giovanni, de Mozart."]]],
["salzburgo","Salzburgo","Áustria",47.8095,13.0550,"castelo",[
 ["Fortaleza de Hohensalzburg","a partir de 1077","Uma das maiores fortalezas medievais da Europa, nunca tomada à força."],
 ["Casa natal de Mozart","1756","O compositor nasceu no terceiro andar, na Getreidegasse."],
 ["Catedral de Salzburgo","1628","Barroca. Guarda a pia onde Mozart foi batizado."],
 ["Palácio e Jardins Mirabell","1606","Jardim barroco que aparece em A Noviça Rebelde."]]],
["innsbruck","Innsbruck","Áustria",47.2692,11.4041,"vila",[
 ["Telhadinho de Ouro","1500","Varanda do imperador Maximiliano I, com telhas de cobre dourado."],
 ["Hofkirche","séc. XVI","Vinte e oito estátuas de bronze vigiam um túmulo vazio."],
 ["Hofburg de Innsbruck","séculos XV–XVIII","Palácio reformado por Maria Teresa."]]],
["roma","Roma","Itália",41.9028,12.4964,"coliseu",[
 ["Coliseu","c. 72–80 d.C.","Anfiteatro para cerca de 50 mil pessoas, palco de gladiadores."],
 ["Fórum Romano e Palatino","séc. VII a.C. em diante","O centro político do império, com entrada junto ao Coliseu."],
 ["Panteão","c. 125 d.C.","Ainda tem a maior cúpula de concreto sem armação do mundo."],
 ["Basílica de São Pedro","1506–1626","Cúpula de Michelangelo e a Pietà, no Vaticano."],
 ["Fontana di Trevi","1732–1762","Fonte barroca alimentada por um aqueduto da época de Augusto."]]],
["florenca","Florença","Itália",43.7696,11.2558,"duomo",[
 ["Duomo e cúpula de Brunelleschi","1296–1436","Cúpula feita sem escoras, façanha que marcou o Renascimento."],
 ["Ponte Vecchio","1345","Única ponte da cidade poupada na retirada alemã de 1944."],
 ["Palazzo Vecchio","1299–1314","Sede do governo da república e depois dos Médici."],
 ["Galeria Uffizi","1560–1581","Botticelli, Leonardo e Michelangelo nos antigos escritórios dos Médici."],
 ["Basílica de Santa Croce","a partir de 1294","Túmulos de Michelangelo, Galileu e Maquiavel."]]],
["veneza","Veneza","Itália",45.4408,12.3155,"campanile",[
 ["Basílica de São Marcos","a partir de 1063","Mosaicos dourados e cavalos trazidos de Constantinopla."],
 ["Palácio Ducal","séculos XIV–XV","Sede dos doges, ligada à prisão pela Ponte dos Suspiros."],
 ["Ponte de Rialto","1588–1591","A mais antiga das quatro pontes do Grande Canal."],
 ["Arsenal","a partir do séc. XII","Estaleiro que montava galés em ritmo de linha de produção."]]],
["milao","Milão","Itália",45.4642,9.1900,"catedral",[
 ["Duomo de Milão","1386–1965","Quase seis séculos de obra e um terraço entre as agulhas."],
 ["A Última Ceia","1495–1498","Mural de Leonardo em Santa Maria delle Grazie. Reserve bem antes."],
 ["Castello Sforzesco","séc. XV","Fortaleza dos duques, com a Pietà Rondanini de Michelangelo."],
 ["Galleria Vittorio Emanuele II","1865–1877","Uma das galerias comerciais mais antigas em funcionamento."],
 ["Teatro alla Scala","1778","O palco de estreia de várias óperas de Verdi e Puccini."]]],
["pisa","Pisa","Itália",43.7228,10.4017,"pisa",[
 ["Torre de Pisa","1173–1372","Começou a inclinar ainda na obra, por causa do solo macio."],
 ["Catedral de Pisa","a partir de 1063","Modelo do românico pisano, em mármore listrado."],
 ["Batistério","a partir de 1152","O maior batistério da Itália, com acústica impressionante."]]],
["verona","Verona","Itália",45.4384,10.9916,"coliseu",[
 ["Arena de Verona","séc. I","Anfiteatro romano que recebe óperas no verão."],
 ["Casa de Julieta","séc. XIII","Casa medieval ligada à lenda. A varanda é do séc. XX."],
 ["Castelvecchio","séc. XIV","Castelo e ponte fortificada da família Scaligeri."]]],
["napoles","Nápoles","Itália",40.8518,14.2681,"castelo",[
 ["Pompeia","79 d.C.","Cidade soterrada pelo Vesúvio, a meia hora de trem."],
 ["Spaccanapoli e centro histórico","traçado grego","Ruas que seguem o desenho da antiga Neápolis."],
 ["Museu Arqueológico Nacional","1816","Os mosaicos e afrescos originais de Pompeia."],
 ["Castel dell'Ovo","séc. XII","O castelo mais antigo da cidade, sobre uma ilhota."]]],
["praga","Praga","Tchéquia",50.0755,14.4378,"torre",[
 ["Ponte Carlos","1357–1402","Trinta estátuas sobre o rio Moldava. Vá bem cedo."],
 ["Castelo de Praga","séc. IX em diante","Um dos maiores castelos do mundo, com a Catedral de São Vito."],
 ["Relógio Astronômico","1410","Um dos mais antigos em funcionamento, com desfile dos apóstolos."],
 ["Josefov","séc. XIII em diante","Bairro judeu com a Sinagoga Velha-Nova e o antigo cemitério."]]],
["budapeste","Budapeste","Hungria",47.4979,19.0402,"parlamento",[
 ["Parlamento Húngaro","1885–1904","Abriga a coroa de Santo Estêvão, à beira do Danúbio."],
 ["Castelo de Buda","a partir do séc. XIII","Palácio destruído e refeito várias vezes."],
 ["Bastião dos Pescadores","1895–1902","Sete torres em homenagem às tribos magiares."],
 ["Ponte das Correntes","1849","A primeira ponte fixa entre Buda e Peste."],
 ["Termas Széchenyi","1913","Banhos termais em um palácio neobarroco."]]],
["cracovia","Cracóvia","Polônia",50.0647,19.9450,"catedral",[
 ["Castelo de Wawel","séc. XI em diante","Residência e panteão dos reis poloneses."],
 ["Praça do Mercado","1257","Uma das maiores praças medievais da Europa."],
 ["Basílica de Santa Maria","séc. XIV","Um trompetista toca do alto da torre a cada hora."],
 ["Auschwitz-Birkenau","1940–1945","Memorial do maior campo nazista, a cerca de 65 km."],
 ["Mina de sal de Wieliczka","séc. XIII","Capelas e esculturas talhadas no sal, debaixo da terra."]]],
["varsovia","Varsóvia","Polônia",52.2297,21.0122,"vila",[
 ["Cidade Velha","reconstruída após 1945","Refeita com ajuda das pinturas de Bellotto."],
 ["Castelo Real","séculos XVI–XVII","Dinamitado em 1944 e reaberto em 1984."],
 ["Monumento aos Heróis do Gueto","1948","Memória do levante judeu de 1943."]]],
["liubliana","Liubliana","Eslovênia",46.0569,14.5058,"castelo",[
 ["Castelo de Liubliana","séculos XI–XV","No alto do morro, com acesso por funicular."],
 ["Ponte dos Dragões","1901","Os dragões de cobre viraram símbolo da cidade."],
 ["Ponte Tripla","1932","Três pontes lado a lado, desenho de Jože Plečnik."]]],
["split","Split","Croácia",43.5081,16.4402,"campanile",[
 ["Palácio de Diocleciano","c. 305","Palácio de um imperador romano que virou centro da cidade."],
 ["Catedral de São Dômnio","séc. IV","Funciona no mausoléu do próprio Diocleciano."],
 ["Ruínas de Salona","época romana","A antiga capital da Dalmácia, nos arredores."]]],
["dubrovnik","Dubrovnik","Croácia",42.6507,18.0944,"castelo",[
 ["Muralhas de Dubrovnik","séculos XIII–XVII","Quase 2 km de caminhada sobre o Adriático."],
 ["Stradun","após 1667","Rua principal refeita depois do grande terremoto."],
 ["Forte Lovrijenac","medieval","Fortaleza sobre um rochedo, fora das muralhas."]]],
["atenas","Atenas","Grécia",37.9838,23.7275,"partenon",[
 ["Acrópole e Partenon","447–432 a.C.","Templo de Atena erguido no governo de Péricles."],
 ["Ágora Antiga","séc. VI a.C.","Onde Sócrates debatia. O Templo de Hefesto está quase inteiro."],
 ["Templo de Zeus Olímpico","até 132 d.C.","Levou mais de seis séculos e foi concluído por Adriano."],
 ["Teatro de Dioniso","séc. V a.C.","Berço do teatro grego, na encosta da Acrópole."],
 ["Estádio Panatenaico","séc. IV a.C.","Todo em mármore, sediou os Jogos Olímpicos de 1896."]]],
["istambul","Istambul","Turquia",41.0082,28.9784,"mesquita",[
 ["Hagia Sophia","532–537","Foi catedral bizantina, mesquita, museu e mesquita de novo."],
 ["Mesquita Azul","1609–1617","Seis minaretes e um interior coberto de azulejos de Iznik."],
 ["Palácio Topkapı","a partir de 1460","Sede dos sultões otomanos por quase quatro séculos."],
 ["Cisterna da Basílica","532","Reservatório subterrâneo com 336 colunas."]]],
["copenhague","Copenhague","Dinamarca",55.6761,12.5683,"vila",[
 ["Nyhavn","séc. XVII","Porto de casas coloridas onde morou Hans Christian Andersen."],
 ["Castelo de Rosenborg","séc. XVII","Refúgio de Cristiano IV, com as joias da coroa."],
 ["Torre Redonda","1642","Observatório que se sobe por uma rampa em espiral."],
 ["Castelo de Kronborg","séc. XVI","O Elsinore de Hamlet, a menos de uma hora de trem."]]],
["estocolmo","Estocolmo","Suécia",59.3293,18.0686,"campanile",[
 ["Gamla Stan","séc. XIII","Centro medieval em uma ilha, com um beco de menos de 1 m de largura."],
 ["Museu Vasa","1628","Navio de guerra que afundou na viagem de estreia e foi resgatado em 1961."],
 ["Palácio Real","séc. XVIII","Mais de 600 cômodos e troca da guarda."]]],
["oslo","Oslo","Noruega",59.9139,10.7522,"castelo",[
 ["Fortaleza de Akershus","c. 1300","Castelo medieval que protegia o porto."],
 ["Museu do Fram","1892","O navio polar usado por Nansen e Amundsen."],
 ["Igreja de madeira de Gol","c. 1200","Igreja medieval remontada no Museu do Povo Norueguês."]]],
["helsinque","Helsinque","Finlândia",60.1699,24.9384,"cupula",[
 ["Suomenlinna","1748","Fortaleza marítima espalhada por ilhas, a 15 minutos de balsa."],
 ["Catedral de Helsinque","1852","Neoclássica e branca, sobre a Praça do Senado."],
 ["Catedral Uspenski","1868","Igreja ortodoxa de tijolos da época russa."]]],
["tallinn","Tallinn","Estônia",59.4370,24.7536,"torre",[
 ["Praça e Prefeitura","1404","Prefeitura gótica na praça da antiga cidade hanseática."],
 ["Muralhas e torres","séculos XIII–XVI","Boa parte das torres medievais continua de pé."],
 ["Catedral Alexandre Nevsky","1900","Cúpulas ortodoxas no alto de Toompea."]]]
].map(([id,nome,pais,lat,lon,mini,pts])=>({id,nome,pais,lat,lon,mini,
  pontos:pts.map(([n,e,t],i)=>({id:id+"-"+(i+1),nome:n,epoca:e,texto:t}))}));

// Roteiros prontos para começar: [cidade, noites, como se chega]
const ROTEIROS = [
 {nome:"Clássica de trem",frase:"Quatro capitais e a Itália",paradas:[["londres",3,"aviao"],["paris",4,"trem"],["zurique",1,"trem"],["milao",2,"trem"],["florenca",2,"trem"],["roma",4,"trem"]]},
 {nome:"Ibérica",frase:"De Lisboa a Barcelona",paradas:[["lisboa",3,"aviao"],["porto",2,"trem"],["madri",3,"aviao"],["sevilha",2,"trem"],["granada",2,"trem"],["barcelona",4,"trem"]]},
 {nome:"Europa Central",frase:"Castelos, impérios e o Danúbio",paradas:[["berlim",3,"aviao"],["dresden",1,"trem"],["praga",3,"trem"],["viena",3,"trem"],["budapeste",3,"trem"],["cracovia",2,"trem"]]},
 {nome:"Norte e canais",frase:"Da Holanda à Escandinávia",paradas:[["bruxelas",2,"aviao"],["bruges",1,"trem"],["amsterda",3,"trem"],["colonia",1,"trem"],["copenhague",3,"trem"],["estocolmo",3,"trem"]]}
];

// Aeroportos reconhecidos na leitura do cartão de embarque
const AEROPORTOS = {CWB:"Curitiba",GRU:"São Paulo",CGH:"São Paulo",VCP:"Campinas",GIG:"Rio de Janeiro",SDU:"Rio de Janeiro",BSB:"Brasília",CNF:"Belo Horizonte",POA:"Porto Alegre",FLN:"Florianópolis",REC:"Recife",SSA:"Salvador",FOR:"Fortaleza",NAT:"Natal",BEL:"Belém",
LIS:"Lisboa",OPO:"Porto",FAO:"Faro",MAD:"Madri",BCN:"Barcelona",SVQ:"Sevilha",AGP:"Málaga",VLC:"Valência",GRX:"Granada",PMI:"Palma",BIO:"Bilbao",IBZ:"Ibiza",CDG:"Paris",ORY:"Paris",BVA:"Paris",LYS:"Lyon",NCE:"Nice",MRS:"Marselha",TLS:"Toulouse",BOD:"Bordeaux",
LHR:"Londres",LGW:"Londres",STN:"Londres",LTN:"Londres",LCY:"Londres",EDI:"Edimburgo",GLA:"Glasgow",MAN:"Manchester",DUB:"Dublin",BRU:"Bruxelas",CRL:"Bruxelas",AMS:"Amsterdã",EIN:"Eindhoven",BER:"Berlim",MUC:"Munique",FRA:"Frankfurt",CGN:"Colônia",DUS:"Düsseldorf",HAM:"Hamburgo",STR:"Stuttgart",DRS:"Dresden",
ZRH:"Zurique",GVA:"Genebra",BSL:"Basileia",VIE:"Viena",SZG:"Salzburgo",INN:"Innsbruck",FCO:"Roma",CIA:"Roma",FLR:"Florença",PSA:"Pisa",VCE:"Veneza",TSF:"Treviso",MXP:"Milão",LIN:"Milão",BGY:"Bérgamo",NAP:"Nápoles",VRN:"Verona",BLQ:"Bolonha",CTA:"Catânia",PMO:"Palermo",
PRG:"Praga",BUD:"Budapeste",KRK:"Cracóvia",WAW:"Varsóvia",WMI:"Varsóvia",LJU:"Liubliana",SPU:"Split",DBV:"Dubrovnik",ZAG:"Zagreb",ATH:"Atenas",JTR:"Santorini",JMK:"Mykonos",SKG:"Tessalônica",IST:"Istambul",SAW:"Istambul",CPH:"Copenhague",ARN:"Estocolmo",OSL:"Oslo",BGO:"Bergen",HEL:"Helsinque",TLL:"Tallinn",RIX:"Riga",VNO:"Vilnius",KEF:"Reykjavík",OTP:"Bucareste",SOF:"Sófia",BEG:"Belgrado",MLA:"Malta",LUX:"Luxemburgo"};
if (typeof module !== "undefined") module.exports = {CIDADES, ROTEIROS, AEROPORTOS};
