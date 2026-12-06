-- minhaCPA — banco de questões autorais da CPA (estilo da nova prova: situação de cliente).
-- Distribuição do simulado (50 q): M1=10, M2=20, M3=15, M4=5. Banco: M1=12, M2=22, M3=16, M4=8.

create or replace function pg_temp.q(
  p_module int, p_case text, p_stem text, p_opts text[], p_correct int, p_expl text, p_diff int default 2
) returns void language plpgsql as $$
declare v_id uuid;
begin
  insert into public.questions (module_id, case_text, stem, options, difficulty)
  select m.id, p_case, p_stem, to_jsonb(p_opts), p_diff
    from public.modules m join public.certifications c on c.id = m.certification_id
   where c.slug = 'cpa' and m.number = p_module
  returning id into v_id;
  insert into public.question_keys (question_id, correct_index, explanation)
  values (v_id, p_correct, p_expl);
end $$;

-- ===================== MÓDULO 1 (12) =====================
select pg_temp.q(1, null, 'Qual órgão é responsável por fixar a meta de inflação no Brasil?',
  array['Banco Central do Brasil','Conselho Monetário Nacional','Comitê de Política Monetária','Comissão de Valores Mobiliários'], 1,
  'O CMN fixa a meta de inflação. O Copom, do Banco Central, define a Selic para atingi-la.', 1);
select pg_temp.q(1, 'Uma cliente reclama que o fundo de investimento em que aplicou não divulgou corretamente os documentos da oferta.',
  'Qual órgão supervisiona esse tipo de produto?',
  array['Susep','Previc','CVM','Banco Central'], 2,
  'Fundos de investimento são valores mobiliários, supervisionados pela CVM.', 1);
select pg_temp.q(1, null, 'Um cliente quer reclamar de um plano VGBL. Qual órgão supervisiona esse produto?',
  array['CVM','Susep','Previc','ANBIMA'], 1,
  'PGBL e VGBL são produtos de previdência aberta, supervisionados pela Susep.', 1);
select pg_temp.q(1, null, 'O Copom decide elevar a meta da taxa Selic. Qual é o efeito esperado mais provável?',
  array['Estímulo ao consumo e aumento da inflação','Crédito mais caro e pressão de baixa na inflação','Valorização imediata dos títulos prefixados já emitidos','Redução da rentabilidade dos títulos pós-fixados'], 1,
  'Juros maiores encarecem o crédito, desaceleram a demanda e ajudam a conter a inflação. Prefixados já emitidos perdem valor.', 2);
select pg_temp.q(1, null, 'Uma aplicação rendeu 9% no ano e a inflação do período foi de 4%. Qual foi, aproximadamente, a taxa real?',
  array['5,00%','4,81%','13,36%','2,25%'], 1,
  'Taxa real = 1,09 / 1,04 − 1 ≈ 4,81%. A subtração simples superestima o ganho.', 2);
select pg_temp.q(1, 'Carlos comprou, pelo home broker, ações de uma empresa que outro investidor estava vendendo.',
  'Em qual mercado ocorreu a operação?',
  array['Mercado primário, pois a empresa recebeu os recursos','Mercado secundário, pois a negociação foi entre investidores','Mercado de balcão não organizado','Oferta pública inicial'], 1,
  'No secundário, os papéis trocam de mãos entre investidores e o emissor não capta recursos.', 1);
select pg_temp.q(1, null, 'Qual é o prazo padrão de liquidação de uma compra de ações no mercado à vista da B3?',
  array['D+0','D+1','D+2','D+3'], 2,
  'A liquidação no mercado à vista de ações ocorre em D+2.', 1);
select pg_temp.q(1, 'Uma cliente tem R$ 400 mil em CDB de um único banco e R$ 100 mil em LCI do mesmo conglomerado.',
  'Em caso de quebra do conglomerado, quanto o FGC garante a ela, no máximo?',
  array['R$ 500 mil','R$ 400 mil','R$ 250 mil','R$ 1 milhão'], 2,
  'O limite é de R$ 250 mil por CPF por instituição ou conglomerado, somando os produtos cobertos.', 2);
select pg_temp.q(1, null, 'Qual destes investimentos NÃO tem cobertura do FGC?',
  array['LCA','Poupança','Debênture','CDB'], 2,
  'Debêntures são dívidas de empresas não financeiras e não contam com o FGC.', 1);
select pg_temp.q(1, 'Um cliente começa a depositar em espécie valores logo abaixo do limite de monitoramento, várias vezes por semana, sem renda compatível.',
  'Qual é a conduta correta do profissional?',
  array['Perguntar ao cliente se ele está lavando dinheiro','Comunicar a situação pelos canais internos de prevenção, sem alertar o cliente','Recusar os depósitos e encerrar a conta imediatamente','Ignorar, pois cada depósito está abaixo do limite'], 1,
  'Fracionamento é sinal clássico de lavagem. A comunicação segue os canais internos até o Coaf, e o cliente não deve ser avisado.', 2);
select pg_temp.q(1, null, 'A ANBIMA, no mercado financeiro brasileiro, atua principalmente como:',
  array['Órgão normativo do SFN','Autarquia federal supervisora','Entidade de autorregulação','Câmara de liquidação de títulos públicos'], 2,
  'A ANBIMA é entidade de autorregulação: as instituições aderem a seus códigos.', 1);
select pg_temp.q(1, null, 'Qual instrumento de política monetária consiste na compra e venda de títulos públicos pelo Banco Central?',
  array['Depósito compulsório','Redesconto','Operações de mercado aberto (open market)','Política cambial'], 2,
  'Open market é a compra e venda de títulos públicos para ajustar a liquidez e manter a Selic na meta.', 1);

-- ===================== MÓDULO 2 (22) =====================
select pg_temp.q(2, 'Juliana quer montar sua reserva de emergência e precisa poder sacar a qualquer momento sem perder valor.',
  'Qual título público é o mais adequado?',
  array['Tesouro Prefixado (LTN)','Tesouro IPCA+ (NTN-B Principal)','Tesouro Selic (LFT)','Tesouro Prefixado com juros semestrais (NTN-F)'], 2,
  'O Tesouro Selic tem baixa oscilação de preço e liquidez diária, ideal para reserva.', 1);
select pg_temp.q(2, null, 'Um investidor resgatou um CDB após 400 dias. Qual alíquota de IR incidiu sobre o rendimento?',
  array['22,5%','20%','17,5%','15%'], 2,
  'De 361 a 720 dias a alíquota é 17,5%.', 1);
select pg_temp.q(2, null, 'Um cliente resgatou um CDB 10 dias após a aplicação. Quais tributos incidem?',
  array['Somente IOF','Somente IR de 22,5%','IOF regressivo e IR de 22,5% sobre o rendimento','Nenhum, pois o prazo é curto'], 2,
  'Antes de 30 dias incide IOF regressivo; o IR de 22,5% incide sobre o rendimento que sobra.', 2);
select pg_temp.q(2, null, 'Qual destes investimentos é isento de IR para pessoa física?',
  array['CDB','LCI','Tesouro Selic','Fundo DI'], 1,
  'LCI, LCA, CRI, CRA, poupança e debêntures incentivadas são isentos de IR para pessoa física.', 1);
select pg_temp.q(2, 'Roberto acredita que os juros vão cair nos próximos meses e quer aproveitar esse cenário com renda fixa.',
  'Qual tipo de título tende a se beneficiar mais?',
  array['Pós-fixado atrelado ao CDI','Prefixado','Poupança','Fundo DI'], 1,
  'Quando os juros caem, títulos prefixados já comprados se valorizam na marcação a mercado.', 2);
select pg_temp.q(2, 'Ana comprou um Tesouro IPCA+ com vencimento em 10 anos. Dois anos depois, os juros de mercado subiram bastante e ela precisa resgatar.',
  'O que tende a acontecer?',
  array['Ela recebe a taxa contratada, pois títulos públicos não oscilam','O preço do título caiu e ela pode ter rentabilidade menor que a contratada ou até prejuízo','O FGC cobre a diferença','O título fica bloqueado até o vencimento'], 1,
  'Com alta de juros, o preço de títulos IPCA+ cai. A taxa contratada só é garantida se levado ao vencimento.', 2);
select pg_temp.q(2, null, 'O come-cotas de um fundo de renda fixa de longo prazo ocorre:',
  array['Todo mês, à alíquota de 22,5%','Em maio e novembro, à alíquota de 15%','Somente no resgate','Em junho e dezembro, à alíquota de 20%'], 1,
  'Fundos de longo prazo antecipam o IR em maio e novembro à alíquota de 15%.', 1);
select pg_temp.q(2, null, 'Qual afirmação sobre fundos de ações está correta?',
  array['Têm come-cotas semestral','O IR é de 15% sobre o ganho e cobrado somente no resgate','São garantidos pelo FGC','Seguem a tabela regressiva da renda fixa'], 1,
  'Fundos de ações não têm come-cotas; o IR de 15% é cobrado no resgate.', 1);
select pg_temp.q(2, null, 'Em um fundo de investimento, quem escolhe os ativos que compõem a carteira?',
  array['Administrador fiduciário','Custodiante','Gestor','Distribuidor'], 2,
  'O gestor toma as decisões de investimento. O administrador responde pelo funcionamento do fundo.', 1);
select pg_temp.q(2, null, 'A taxa de performance de um fundo é cobrada:',
  array['Sempre, sobre o patrimônio total','Apenas sobre a rentabilidade que superar o benchmark definido','Somente no come-cotas','Apenas em fundos de renda fixa'], 1,
  'A performance remunera o gestor pelo que exceder o índice de referência.', 1);
select pg_temp.q(2, 'Um investidor vendeu, no mês, R$ 15 mil em ações no mercado à vista, com lucro de R$ 3 mil, sem operações de day trade.',
  'Quanto ele deve de IR?',
  array['R$ 450','R$ 600','Nada, pois as vendas no mês ficaram até R$ 20 mil','R$ 2.250'], 2,
  'Vendas de ações no mercado à vista de até R$ 20 mil no mês são isentas (exceto day trade).', 2);
select pg_temp.q(2, null, 'A alíquota de IR sobre o lucro em operações de day trade com ações é de:',
  array['15%','17,5%','20%','22,5%'], 2,
  'Day trade é tributado a 20%; operações comuns, a 15%.', 1);
select pg_temp.q(2, null, 'Qual é a principal diferença entre ações ordinárias (ON) e preferenciais (PN)?',
  array['ON dão direito a voto; PN têm prioridade no recebimento de dividendos','PN dão direito a voto; ON não','ON são garantidas pelo FGC','Não há diferença de direitos'], 0,
  'Ordinárias conferem voto; preferenciais dão prioridade nos dividendos.', 1);
select pg_temp.q(2, 'Paulo faz declaração completa do IR, contribui para o INSS e tem renda bruta tributável de R$ 200 mil ao ano.',
  'Qual plano de previdência é o mais indicado para aproveitar benefício fiscal, e até quanto ele pode deduzir?',
  array['VGBL, até R$ 24 mil','PGBL, até R$ 24 mil','PGBL, até R$ 40 mil','VGBL, sem limite'], 1,
  'No PGBL, quem faz declaração completa deduz até 12% da renda bruta tributável: 12% de 200 mil = R$ 24 mil.', 2);
select pg_temp.q(2, null, 'No VGBL, o Imposto de Renda no resgate incide sobre:',
  array['O valor total resgatado','Somente os rendimentos','Somente as contribuições','Nada, o VGBL é isento'], 1,
  'No VGBL o IR incide só sobre os rendimentos; no PGBL, sobre o valor total.', 1);
select pg_temp.q(2, 'Marina tem 35 anos e pretende deixar o dinheiro na previdência por mais de 15 anos.',
  'Qual regime de tributação tende a ser mais vantajoso?',
  array['Progressivo compensável','Regressivo, que chega a 10% após 10 anos','Tabela da renda fixa','Isento'], 1,
  'Para prazos longos, o regime regressivo chega a 10% após 10 anos de acumulação.', 2);
select pg_temp.q(2, null, 'Qual vantagem da previdência complementar costuma ser destacada no planejamento sucessório?',
  array['Garantia do FGC','Os valores vão aos beneficiários indicados, em geral sem passar por inventário','Isenção total de IR','Rentabilidade garantida'], 1,
  'Os recursos são pagos diretamente aos beneficiários indicados, normalmente fora do inventário.', 2);
select pg_temp.q(2, 'Um cliente compara dois empréstimos: o primeiro tem juros de 1,8% ao mês e o segundo, 1,9% ao mês. O primeiro inclui tarifas e seguro embutidos.',
  'Qual informação ele deve comparar para escolher?',
  array['Somente a taxa de juros mensal','O CET de cada proposta','O valor da primeira parcela','O prazo do contrato'], 1,
  'O CET reúne juros, tarifas, tributos e seguros e é a medida correta de comparação.', 2);
select pg_temp.q(2, null, 'No sistema de amortização SAC:',
  array['As parcelas são fixas','As parcelas são decrescentes, pois a amortização é constante','Paga-se mais juros totais que na Price','A amortização cresce ao longo do tempo'], 1,
  'No SAC a amortização é constante e os juros caem, então as parcelas diminuem.', 2);
select pg_temp.q(2, 'Uma cliente com R$ 8 mil no rotativo do cartão pergunta qual investimento fazer com R$ 5 mil que recebeu.',
  'Qual é a melhor orientação?',
  array['Investir em CDB para ganhar com juros compostos','Usar os recursos para reduzir a dívida do rotativo','Aplicar em ações para buscar retorno maior','Contratar previdência'], 1,
  'O rotativo do cartão tem juros muito maiores que qualquer aplicação conservadora. Quitar a dívida vem primeiro.', 1);
select pg_temp.q(2, null, 'No seguro de vida, a indenização paga aos beneficiários:',
  array['Entra no inventário como herança','Não entra no inventário e não é considerada herança','É tributada pela tabela regressiva','É garantida pelo FGC'], 1,
  'O capital segurado vai diretamente aos beneficiários e não integra a herança.', 1);
select pg_temp.q(2, null, 'No seguro de automóvel, a franquia é:',
  array['O valor pago mensalmente pelo segurado','A parte do prejuízo que fica a cargo do segurado em caso de sinistro','O prazo sem cobertura','O valor máximo da indenização'], 1,
  'Franquia é a participação do segurado no prejuízo. O pagamento do segurado à seguradora é o prêmio.', 1);

-- ===================== MÓDULO 3 (16) =====================
select pg_temp.q(3, 'Lucas, 28 anos, ganha R$ 6 mil por mês, gasta R$ 4 mil e não tem nenhuma reserva. Ele quer investir em ações porque um amigo lucrou bastante.',
  'Qual deve ser a primeira orientação?',
  array['Indicar um fundo de ações com bom histórico','Sugerir que monte primeiro uma reserva de emergência em aplicação líquida e de baixo risco','Recomendar day trade para ganhar experiência','Indicar previdência privada'], 1,
  'Sem reserva, qualquer imprevisto obriga a vender ativos de risco em momento ruim. A reserva vem antes.', 1);
select pg_temp.q(3, null, 'Para quem tem renda estável, a reserva de emergência costuma ser equivalente a:',
  array['1 mês de renda','3 a 6 meses de despesas','12 meses de renda bruta','O valor do patrimônio em imóveis'], 1,
  'A referência usual é de 3 a 6 meses de despesas, com mais para quem tem renda instável.', 1);
select pg_temp.q(3, null, 'Qual característica é a mais importante para a aplicação da reserva de emergência?',
  array['Maior rentabilidade possível','Liquidez e baixo risco','Isenção de IR','Prazo longo'], 1,
  'A reserva precisa estar disponível rapidamente e sem risco de perda.', 1);
select pg_temp.q(3, 'Uma cliente de perfil conservador pede para investir metade do patrimônio em um fundo de ações após ver uma reportagem.',
  'Qual é a conduta adequada segundo a regulação de suitability?',
  array['Recusar a operação sem explicações','Executar a ordem sem comentários, pois o dinheiro é dela','Alertar sobre a inadequação e, se ela mantiver a decisão, obter declaração expressa de ciência antes de executar','Alterar o perfil dela para arrojado sem novo questionário'], 2,
  'A Resolução CVM 30 exige alerta e declaração expressa do cliente quando a ordem é inadequada ao perfil.', 2);
select pg_temp.q(3, null, 'Segundo a Resolução CVM 30, o perfil do cliente deve ser atualizado em intervalos de no máximo:',
  array['6 meses','12 meses','24 meses','36 meses'], 2,
  'A análise de perfil deve ser atualizada em intervalos não superiores a 24 meses.', 1);
select pg_temp.q(3, null, 'Na análise de suitability, quais fatores devem ser considerados?',
  array['Apenas a renda mensal','Objetivos, situação financeira e conhecimento do cliente','Apenas o patrimônio total','Somente a idade e a profissão'], 1,
  'Objetivos, situação financeira e conhecimento/experiência formam a base da análise.', 1);
select pg_temp.q(3, null, 'Um investidor com R$ 2 milhões em aplicações financeiras, que atesta essa condição por escrito, é classificado como:',
  array['Investidor de varejo','Investidor qualificado','Investidor profissional','Investidor institucional'], 1,
  'Acima de R$ 1 milhão com declaração é qualificado; profissional exige mais de R$ 10 milhões.', 2);
select pg_temp.q(3, 'Em atendimento, um cliente pergunta: "Esse fundo vai render 20% como no ano passado, né?"',
  'Qual é a melhor resposta?',
  array['"Sim, o histórico mostra que é garantido."','"Rentabilidade passada não garante resultado futuro. Vamos ver se o risco desse fundo combina com o seu objetivo."','"Não sei, pergunte ao gestor."','"Provavelmente vai render ainda mais este ano."'], 1,
  'Prometer rentabilidade é vedado. A resposta correta esclarece e conduz para a adequação ao perfil.', 1);
select pg_temp.q(3, 'Rita, 60 anos, precisa do dinheiro em 8 meses para a reforma da casa e pergunta sobre um título IPCA+ com vencimento em 2035.',
  'O que o profissional deve fazer?',
  array['Recomendar o título, pois protege da inflação','Explicar que o prazo do título não combina com o objetivo e sugerir alternativa com liquidez e prazo compatíveis','Indicar ações para buscar retorno maior','Sugerir previdência VGBL'], 1,
  'O resgate antecipado de um título longo pode gerar perda por marcação a mercado. O prazo do objetivo manda.', 2);
select pg_temp.q(3, null, 'Ao perceber conflito de interesses entre a meta comercial e o interesse do cliente, o profissional deve, segundo os princípios do Código ANBIMA:',
  array['Priorizar a meta, pois é política da instituição','Agir no melhor interesse do cliente, com transparência','Ocultar a informação do cliente','Transferir o atendimento para outro canal'], 1,
  'Boa-fé, transparência e diligência são princípios centrais do Código de Distribuição.', 1);
select pg_temp.q(3, null, 'Um profissional comenta com amigos o saldo de investimentos de um cliente famoso. Essa conduta viola principalmente:',
  array['As regras do FGC','O sigilo bancário e a proteção de dados','As regras de suitability','A política cambial'], 1,
  'Dados de clientes são protegidos pelo sigilo bancário (LC 105/2001) e pela LGPD.', 1);
select pg_temp.q(3, 'Pedro diz que quer "ganhar mais que a poupança, sem correr muito risco e podendo sacar quando precisar".',
  'Qual pergunta ajuda a qualificar melhor essa necessidade?',
  array['"Você já investiu em ações?"','"Em quanto tempo você imagina usar esse dinheiro e para quê?"','"Quanto você ganha por ano?"','"Prefere banco digital ou tradicional?"'], 1,
  'Prazo e finalidade definem liquidez e risco aceitável, os critérios centrais da recomendação.', 2);
select pg_temp.q(3, null, 'Qual destas atitudes é considerada inadequada no relacionamento com o cliente?',
  array['Explicar taxas e carências antes da aplicação','Recomendar produto alinhado ao perfil','Omitir a taxa de administração para facilitar a venda','Registrar as orientações dadas'], 2,
  'Omitir custos induz o cliente a erro e fere a exigência de informações claras e completas.', 1);
select pg_temp.q(3, 'Um cliente de 40 anos tem reserva formada, nenhuma dívida e quer acumular para a aposentadoria daqui a 25 anos. Faz declaração simplificada do IR.',
  'Qual produto de previdência combina mais com ele?',
  array['PGBL, pela dedução fiscal','VGBL, pois ele não aproveita a dedução do PGBL','Capitalização','Seguro de vida'], 1,
  'Quem usa declaração simplificada não deduz contribuições ao PGBL; o VGBL tributa só os rendimentos.', 2);
select pg_temp.q(3, null, 'Juros compostos significam que:',
  array['Os juros incidem apenas sobre o capital inicial','Os juros de cada período incidem sobre o capital mais os juros acumulados','Os juros são fixos em reais todo mês','Os juros só existem na renda variável'], 1,
  'Nos juros compostos há rendimento sobre rendimento, o que torna o tempo decisivo.', 1);
select pg_temp.q(3, 'Durante o atendimento, a cliente diz: "Eu não entendo nada disso, faz o que você achar melhor".',
  'Qual é a postura mais adequada?',
  array['Aplicar no produto com maior comissão','Executar operações sem consultar, já que ela autorizou','Explicar as opções de forma simples, entender os objetivos e só seguir com a concordância informada dela','Recusar o atendimento'], 2,
  'Operar sem autorização específica é vedado. O profissional deve educar e obter decisão informada.', 2);

-- ===================== MÓDULO 4 (8) =====================
select pg_temp.q(4, null, 'Na sigla ESG, a letra G refere-se a:',
  array['Geração de energia','Governança','Garantia','Gestão de riscos financeiros'], 1,
  'G é governança: estrutura de decisão, transparência e ética da empresa.', 1);
select pg_temp.q(4, null, 'Pelas regras da ANBIMA, um fundo que apenas considera fatores ESG na análise, sem objetivo sustentável como finalidade:',
  array['Pode usar o sufixo IS no nome','É classificado como fundo que integra questões ESG e não pode usar o sufixo IS','É proibido de citar ESG','É automaticamente um fundo de impacto'], 1,
  'O sufixo IS é reservado aos fundos com objetivo sustentável. Os demais apenas integram ESG.', 2);
select pg_temp.q(4, null, 'Divulgar um produto como sustentável sem que ele tenha de fato essas características é chamado de:',
  array['Best-in-class','Greenwashing','Integração ESG','Filtro negativo'], 1,
  'Greenwashing é a falsa alegação de sustentabilidade.', 1);
select pg_temp.q(4, null, 'Em finanças descentralizadas (DeFi), as operações são executadas principalmente por meio de:',
  array['Câmaras de compensação da B3','Contratos inteligentes em blockchain','Agências bancárias','Fundos regulados pela CVM'], 1,
  'Contratos inteligentes executam regras automaticamente na blockchain, sem intermediário tradicional.', 1);
select pg_temp.q(4, null, 'Uma stablecoin é um criptoativo que:',
  array['Tem rentabilidade garantida pelo FGC','Busca manter paridade de valor com outro ativo, como o dólar','É emitido pelo Banco Central','Não pode ser negociado'], 1,
  'Stablecoins buscam estabilidade de preço atrelando o valor a um ativo de referência.', 1);
select pg_temp.q(4, 'Um cliente recebe uma oferta de crédito melhor de outro banco depois de autorizar o compartilhamento de seus dados.',
  'Qual é o princípio central do Open Finance nesse caso?',
  array['Compartilhamento obrigatório de dados de todos os clientes','Compartilhamento com consentimento do cliente, que pode revogá-lo','Venda de dados entre instituições','Fim do sigilo bancário'], 1,
  'Nenhum dado é compartilhado sem consentimento, e o cliente pode revogá-lo quando quiser.', 1);
select pg_temp.q(4, null, 'O Open Insurance, voltado a seguros, previdência aberta e capitalização, é regulado por:',
  array['Banco Central','CVM','Susep','Previc'], 2,
  'O Open Insurance está sob a Susep, que supervisiona seguros e previdência aberta.', 1);
select pg_temp.q(4, null, 'Qual é um risco relevante do uso de inteligência artificial em decisões de crédito?',
  array['Aumento obrigatório das taxas de juros','Vieses nos dados que gerem decisões discriminatórias','Fim da necessidade de proteção de dados','Garantia de aprovação para todos os clientes'], 1,
  'Modelos treinados com dados enviesados podem reproduzir discriminação. Por isso exigem supervisão e explicabilidade.', 2);
