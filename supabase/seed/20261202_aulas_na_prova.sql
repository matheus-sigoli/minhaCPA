-- Conteúdo expandido das 19 aulas da CPA, cada uma com a seção '## Na prova' usada pela página de Revisão.
-- Aplicado no projeto vmcxynhzljidamdtnzvh em 2026-12-02. Rode depois do seed inicial.
update lessons set content_md = $md$O Sistema Financeiro Nacional (SFN) é o conjunto de órgãos, entidades e instituições que fazem o dinheiro circular entre quem **poupa** (os superavitários) e quem **precisa de recursos** (os deficitários). Esse papel de ponte se chama **intermediação financeira**, e é a razão de existir dos bancos, corretoras e demais instituições.

A prova costuma organizar o SFN em três camadas. Decore a lógica, não só os nomes: **quem escreve a regra**, **quem fiscaliza** e **quem atende o público**.

## 1. Órgãos normativos: escrevem as regras
Não atendem clientes nem fiscalizam instituições no dia a dia. Eles definem diretrizes.

- **CMN (Conselho Monetário Nacional):** órgão máximo do SFN. Formado pelo **ministro da Fazenda** (presidente), pelo **ministro do Planejamento e Orçamento** e pelo **presidente do Banco Central**. Fixa a **meta de inflação**, define diretrizes das políticas monetária, cambial e de crédito e regula a constituição e o funcionamento das instituições financeiras.
- **CNSP (Conselho Nacional de Seguros Privados):** regras de seguros privados, resseguros, capitalização e previdência complementar **aberta**.
- **CNPC (Conselho Nacional de Previdência Complementar):** regras da previdência complementar **fechada** (fundos de pensão de empresas e associações).

## 2. Supervisores: fiscalizam e executam
| Supervisor | O que acompanha | Vinculado a |
|---|---|---|
| **Banco Central (BCB)** | Bancos, cooperativas de crédito, financeiras, instituições de pagamento, consórcios. Executa a política monetária e cambial, emite moeda e administra o sistema de pagamentos. | CMN |
| **CVM (Comissão de Valores Mobiliários)** | Mercado de valores mobiliários: ações, debêntures, fundos de investimento, ofertas públicas, gestores, analistas e consultores. | CMN |
| **Susep** | Seguradoras, resseguradoras, previdência aberta (PGBL/VGBL), capitalização e corretores de seguros. | CNSP |
| **Previc** | Entidades fechadas de previdência complementar (fundos de pensão). | CNPC |

O **BCB** tem autonomia formal desde a Lei Complementar 179/2021: presidente e diretores têm mandatos fixos, não coincidentes com o do presidente da República. Seu objetivo fundamental é **assegurar a estabilidade de preços**; de forma complementar, zela pela estabilidade do sistema financeiro, suaviza as flutuações da atividade econômica e fomenta o pleno emprego.

## 3. Operadores: atendem o público
- **Bancos comerciais e múltiplos:** captam depósitos à vista e concedem crédito. O banco múltiplo reúne carteiras (comercial, investimento, crédito imobiliário etc.) numa única instituição.
- **Bancos de investimento:** financiam empresas no médio e longo prazo e estruturam operações de mercado de capitais. Não captam depósito à vista.
- **Caixa Econômica Federal e BNDES:** bancos públicos com papel de fomento (habitação, infraestrutura).
- **Cooperativas de crédito:** os associados são donos e clientes ao mesmo tempo. Depósitos têm cobertura do **FGCoop**, com regras equivalentes às do FGC.
- **Corretoras e distribuidoras de títulos e valores mobiliários:** intermediam a compra e venda de ativos para os investidores.
- **Bolsa (B3)** e entidades de balcão organizado.
- **Seguradoras, entidades de previdência e de capitalização.**
- **Instituições de pagamento** e **fintechs** (SCD e SEP), vistas no Módulo 4.

## Exemplo de raciocínio
Uma cliente reclama que o fundo multimercado que comprou não seguiu a política descrita no regulamento. O produto é um **valor mobiliário**, então a fiscalização é da **CVM**, mesmo que ela tenha comprado na agência de um banco. Se a reclamação fosse sobre a tarifa da conta corrente, o assunto seria do **Banco Central**. Se fosse sobre a negativa de indenização de um seguro de vida, da **Susep**.

## E a ANBIMA?
A ANBIMA é uma **associação** de instituições do mercado e atua com **autorregulação**: as instituições aderem voluntariamente aos seus **códigos** (como o de Distribuição de Produtos de Investimento e o de Administração e Gestão de Recursos de Terceiros) e passam a ser supervisionadas por ela no que esses códigos tratam. A ANBIMA também emite **certificações** como a CPA. Ela **não substitui** a CVM nem o BCB: a regulação estatal continua valendo, e a autorregulação soma exigências.

## Na prova
- **CMN** é normativo e não fiscaliza ninguém. Quem fixa a meta de inflação é o CMN; quem persegue a meta com a Selic é o BCB, via Copom.
- Fundos, ações e debêntures → **CVM**. Contas, crédito e bancos → **BCB**. PGBL, VGBL, seguros e capitalização → **Susep**. Fundos de pensão → **Previc**.
- O canal de venda não muda o regulador: fundo vendido na agência do banco continua sob a **CVM**.
- **ANBIMA** é autorregulação voluntária e certificação. Não é órgão do governo.
- Cooperativa de crédito tem garantia do **FGCoop**, não do FGC.
$md$, minutes = 18, updated_at = now() where id = 'ce95ac45-08f1-4470-9e7e-269d19925422';
update lessons set content_md = $md$Política econômica é o conjunto de ações do governo para manter a economia estável, com crescimento, emprego e inflação controlada. Para a CPA importam quatro frentes: **monetária**, **fiscal**, **cambial** e o **sistema de metas de inflação**, além dos indicadores que as acompanham.

## Política monetária
Controla a quantidade de moeda em circulação e o **custo do dinheiro** (os juros). Quem executa é o **Banco Central**.

**Copom (Comitê de Política Monetária):** formado pela diretoria do BCB. Reúne-se **8 vezes por ano** (a cada 45 dias, aproximadamente) e define a **meta da taxa Selic**.

**Efeito da Selic na economia e nos investimentos**
| | Selic sobe | Selic cai |
|---|---|---|
| Crédito | Mais caro | Mais barato |
| Consumo e atividade | Desaceleram | Aceleram |
| Inflação | Tende a cair | Pode subir |
| Pós-fixados (CDI/Selic) | Passam a render mais | Passam a render menos |
| Prefixados e IPCA+ já comprados | **Perdem valor** na marcação a mercado | **Ganham valor** na marcação a mercado |
| Bolsa | Tende a sofrer (renda fixa fica mais atraente) | Tende a se beneficiar |

**Instrumentos de política monetária**
- **Operações de mercado aberto (open market):** compra e venda de títulos públicos pelo BCB. É o instrumento do dia a dia para manter a Selic na meta. Comprar títulos **injeta** dinheiro; vender **enxuga**.
- **Depósito compulsório:** parte dos depósitos que os bancos são obrigados a deixar no BCB. Aumentar o compulsório reduz o dinheiro disponível para crédito.
- **Redesconto:** empréstimo do BCB aos bancos para cobrir falta de liquidez. Encarecê-lo inibe a expansão do crédito.

**Selic Meta x Selic Over:** a meta é definida pelo Copom; a **Selic Over** (ou efetiva) é a taxa média das operações compromissadas de um dia lastreadas em títulos públicos, registradas no sistema Selic. Ela fica muito próxima da meta.

## Sistema de metas de inflação
O **CMN** fixa a meta, medida pelo **IPCA** (calculado pelo IBGE). Desde 2025 o regime é de **meta contínua**: o alvo é **3% ao ano**, com intervalo de tolerância de **1,5 ponto percentual** para mais ou para menos (de 1,5% a 4,5%).

O descumprimento acontece quando a inflação acumulada em 12 meses fica **fora do intervalo por seis meses consecutivos**. Nesse caso, o presidente do BCB publica uma **nota no Relatório de Política Monetária** e uma **carta aberta** ao ministro da Fazenda explicando causas, providências e prazo para voltar à meta.

## Política fiscal
Trata das **receitas** (tributos) e **despesas** do governo.
- **Superávit primário:** arrecadação maior que gastos, **sem contar os juros** da dívida.
- **Déficit:** o governo gasta mais do que arrecada e precisa se endividar emitindo títulos. Dívida alta e crescente aumenta o risco percebido e pressiona os juros para cima.
- **Política expansionista:** mais gastos ou menos impostos, estimula a economia. **Contracionista:** o contrário.

## Política cambial
O Brasil adota **câmbio flutuante**: o preço do dólar é formado pela oferta e procura. O BCB pode intervir (leilões de dólar, swaps cambiais) para reduzir **volatilidade excessiva**, sem fixar o preço.
- **Real se desvaloriza (dólar sobe):** importados ficam mais caros, pressionando a inflação; exportadores ganham competitividade.
- **Real se valoriza (dólar cai):** importados ficam mais baratos; exportações perdem competitividade.

**Reservas internacionais** são os ativos em moeda estrangeira mantidos pelo BCB e funcionam como colchão contra choques externos.

## Indicadores que caem
- **PIB:** soma do valor de todos os bens e serviços **finais** produzidos no país num período. Dois trimestres seguidos de queda costumam ser chamados de recessão técnica.
- **IPCA:** índice **oficial** de inflação, base das metas e dos títulos Tesouro IPCA+.
- **IGP-M:** calculado pela FGV, mais sensível a preços no atacado e ao câmbio. Muito usado em reajuste de aluguel.
- **CDI (DI):** taxa média dos empréstimos de um dia entre bancos, lastreados em títulos privados e registrados na B3. É a referência da renda fixa privada e dos fundos DI. Fica muito próxima da Selic.
- **TR (Taxa Referencial):** usada na poupança e em financiamentos habitacionais.
- **Taxa de câmbio PTAX:** média calculada pelo BCB, referência para contratos em dólar.

## Taxa nominal x taxa real
A taxa **nominal** é a que o investimento rende. A taxa **real** desconta a inflação, e a conta é por divisão, não por subtração:

**Taxa real = (1 + taxa nominal) ÷ (1 + inflação) − 1**

> **Exemplo:** um CDB rendeu 11% num ano em que o IPCA foi 4%. Taxa real = 1,11 ÷ 1,04 − 1 ≈ **6,73%**, e não 7%.

## Na prova
- **CMN fixa a meta**; o **Copom** define a **Selic**; o **BCB** executa. Meta atual: **3% contínua, ±1,5 p.p.**, medida pelo **IPCA**.
- Descumprimento da meta = **6 meses seguidos** fora do intervalo no acumulado de 12 meses, com **carta aberta** ao ministro da Fazenda.
- Selic subindo derruba o preço de **prefixados e IPCA+** já comprados e melhora o rendimento dos **pós-fixados**.
- **Open market** é o instrumento mais usado no dia a dia; comprar títulos injeta liquidez, vender retira.
- Taxa real é **divisão**: (1 + nominal) ÷ (1 + inflação) − 1. Alternativa com subtração simples é pegadinha.
$md$, minutes = 20, updated_at = now() where id = 'd28a02a8-c154-40dc-acc1-e2364c87c62a';
update lessons set content_md = $md$Esta aula organiza como os ativos nascem, como trocam de mãos e como a operação é liquidada. A prova adora perguntar **quem recebe o dinheiro** em cada etapa.

## Mercado primário e secundário
- **Primário:** o título ou a ação é vendido **pela primeira vez**. O dinheiro vai para o **emissor** (a empresa, o banco ou o governo), que usa os recursos para financiar suas atividades. Exemplo: o IPO de uma empresa, a emissão de um CDB pelo banco, o leilão de títulos do Tesouro.
- **Secundário:** investidores negociam entre si papéis que **já existem**. O emissor **não recebe nada**. A função do secundário é dar **liquidez**: quem comprou consegue vender antes do vencimento ou sair da ação quando quiser.

Um mercado secundário ativo torna o primário mais atraente: o investidor compra uma emissão nova sabendo que poderá revendê-la.

## Ofertas públicas
Distribuição de valores mobiliários **ao público em geral**, que precisa seguir as regras da CVM (hoje, a **Resolução CVM 160**), com registro ou rito automático conforme o caso, prospecto ou lâmina e intermediação de instituições habilitadas.
- **Oferta primária:** a empresa emite **novos** papéis e **capta** recursos.
- **Oferta secundária:** acionistas que já têm os papéis vendem parte deles. O dinheiro vai para **quem vendeu**, não para a empresa.
- **IPO (Initial Public Offering):** a **primeira** oferta pública de ações de uma empresa, que passa a ser uma companhia aberta listada.
- **Follow-on:** oferta de ações de uma empresa **que já é listada**.

**Underwriting** é o processo de estruturação e colocação de uma oferta, conduzido por bancos coordenadores:
- **Garantia firme:** o coordenador se compromete a comprar o que não for vendido ao público. O emissor tem certeza de quanto vai captar.
- **Melhores esforços:** o coordenador tenta vender, sem garantir o volume. O risco de sobra fica com o emissor.

## Ambientes de negociação
- **Bolsa:** ambiente organizado, com regras de pregão, transparência de preços e **contraparte central** (a câmara da B3 garante a liquidação entre as partes).
- **Balcão organizado:** fora do pregão, mas com registro das operações e supervisão de uma entidade autorizada (é onde se registram CDBs, debêntures, CRIs).
- **Balcão não organizado:** negociação direta entre as partes, sem um ambiente administrado.

## Operações compromissadas
Venda de um título com o **compromisso de recompra** em data e preço definidos (ou o contrário). Funcionam como um empréstimo de curto prazo com o título como garantia. São usadas pelo BCB no open market e pelos bancos para aplicar o caixa de clientes. **Não têm cobertura do FGC** quando lastreadas em títulos públicos.

## Liquidação e custódia
- **Liquidação:** a troca efetiva do ativo pelo dinheiro. Tem duas pernas, a **física** (entrega do ativo) e a **financeira** (pagamento).
- **Entrega contra pagamento (DVP):** o ativo só é entregue se o dinheiro for pago, e vice-versa. Elimina o risco de uma parte cumprir e a outra não.
- **Prazos:** ações no mercado à vista liquidam em **D+2** (dois dias úteis após o pregão). Títulos públicos no Tesouro Direto liquidam em D+0 na compra em dia útil, dentro do horário.
- **Custódia:** a guarda dos ativos em nome do investidor, com controle de eventos (juros, dividendos, amortizações). O investidor consegue consultar seus ativos na central depositária, como a **Área do Investidor da B3**.
- **Sistema Selic:** do BCB, registra, custodia e liquida **títulos públicos federais**.
- **B3:** registra, custodia e liquida **ações e ativos privados** (CDB, LCI, debêntures, CRI, cotas de fundos listados).

## Na prova
- Comprar ação de outro investidor na bolsa é **mercado secundário**: a empresa **não capta** nada.
- Em **oferta secundária**, o dinheiro vai para o **acionista vendedor**. Só a **primária** capitaliza a empresa.
- **Garantia firme** = coordenador banca a sobra; **melhores esforços** = risco do emissor.
- Ações à vista liquidam em **D+2**. Títulos públicos ficam no **Selic**; ativos privados e ações, na **B3**.
- Compromissada lastreada em título público **não tem FGC**.
$md$, minutes = 16, updated_at = now() where id = '4618453b-8533-46f6-8b84-13da9ae65cc7';
update lessons set content_md = $md$Esta aula junta três temas que costumam aparecer juntos em questões de atendimento: a infraestrutura que faz o mercado funcionar, as proteções que existem para o investidor e as regras de prevenção à lavagem de dinheiro.

## Infraestrutura de mercado
- **B3:** reúne bolsa (ações, derivativos, ETFs, FIIs), balcão organizado, **câmara de compensação** (contraparte central) e **central depositária** (custódia). É a principal infraestrutura do mercado de capitais brasileiro.
- **Sistema Selic:** administrado pelo BCB, registra e liquida **títulos públicos federais**.
- **SPB (Sistema de Pagamentos Brasileiro):** conjunto de sistemas que transferem recursos e liquidam operações. Inclui o **STR** (Sistema de Transferência de Reservas, por onde passa a TED), o **SPI** (que liquida o **Pix**) e as câmaras da B3. A estrutura do SPB reduz o **risco sistêmico**: a quebra de um participante não deve contaminar os demais.

## FGC: Fundo Garantidor de Créditos
Entidade **privada**, sem fins lucrativos, mantida por contribuições das próprias instituições associadas. Protege o depositante em caso de **intervenção ou liquidação** de uma instituição.

**Limites**
- Até **R$ 250 mil por CPF ou CNPJ, por instituição ou conglomerado financeiro** (somando principal e rendimentos até a data da quebra).
- Teto global de **R$ 1 milhão a cada 4 anos** por CPF, para garantias pagas a uma mesma pessoa.
- Em **conta conjunta**, o limite de R$ 250 mil é **dividido** entre os titulares.

**O que tem cobertura**
Depósitos à vista e de poupança, **CDB e RDB**, **LCI, LCA, LC, LH, LIG**, depósitos a prazo e letras de câmbio, além de operações compromissadas lastreadas em títulos emitidos por empresa ligada.

**O que não tem cobertura**
**Fundos de investimento**, **debêntures**, **CRI e CRA**, **ações**, **títulos públicos** (Tesouro Direto), **previdência** (PGBL/VGBL), COE de algumas estruturas e criptoativos.

> **Exemplo:** um cliente tem R$ 400 mil em CDB do Banco A e R$ 200 mil em LCI do Banco B (conglomerados diferentes). Se os dois quebrassem, receberia até R$ 250 mil do Banco A e R$ 200 mil do Banco B, total de R$ 450 mil, dentro do teto de R$ 1 milhão. Se A e B fossem do mesmo conglomerado, o total coberto seria R$ 250 mil.

## MRP: Mecanismo de Ressarcimento de Prejuízos
Mantido pela **B3 (BSM)**. Ressarce o investidor por prejuízos causados por **falha de um participante** (corretora): execução errada de ordem, uso indevido de custódia, liquidação extrajudicial da corretora. O limite por ocorrência é definido pela BSM. **Não cobre perdas de mercado** nem decisões de investimento do próprio cliente.

## Prevenção à lavagem de dinheiro (PLD)
**Lavagem** é dar aparência legal a recursos de origem criminosa. A **Lei 9.613/1998** define o crime e cria o **Coaf** (Conselho de Controle de Atividades Financeiras), unidade de inteligência financeira que recebe comunicações e produz relatórios para as autoridades.

**Etapas clássicas**
1. **Colocação:** o dinheiro ilícito entra no sistema (depósitos fracionados, compra de bens, câmbio).
2. **Ocultação:** movimentações que dificultam rastrear a origem (transferências entre várias contas, empresas de fachada, paraísos fiscais).
3. **Integração:** o recurso volta à economia com aparência legítima (investimentos, imóveis, empresas).

**Obrigações das instituições** (detalhadas para o mercado de valores mobiliários na **Resolução CVM 50** e, para instituições do BCB, na Circular 3.978)
- **Conhecer o cliente (KYC):** cadastro completo, origem do patrimônio, atualização periódica.
- **Abordagem baseada em risco:** clientes, produtos e canais com mais risco recebem monitoramento mais intenso. **Pessoas expostas politicamente (PEP)** exigem atenção especial.
- **Monitorar** operações atípicas e **comunicar ao Coaf** em até 24 horas da conclusão da análise que as caracterizou como suspeitas.
- **Não informar o cliente** sobre a comunicação.
- **Manter registros** por no mínimo 5 anos.
- Comunicação de boa-fé **não gera responsabilidade civil ou administrativa** para quem comunica.

**Sinais de alerta:** movimentação incompatível com renda ou patrimônio, fracionamento de depósitos para ficar abaixo de limites de controle, resistência em informar a origem dos recursos, uso de terceiros para movimentar, operações sem fundamento econômico.

## Na prova
- **FGC:** R$ 250 mil por CPF **por conglomerado**, teto de R$ 1 milhão a cada 4 anos. Conta conjunta **divide** o limite.
- **Sem FGC:** Tesouro Direto, fundos, debêntures, CRI/CRA, ações e previdência. O Tesouro não precisa: o risco é do governo federal.
- **MRP** cobre falha da **corretora**, nunca perda de mercado.
- Lavagem: **colocação, ocultação, integração**, nessa ordem.
- Suspeita de lavagem: **comunicar ao Coaf** pelos canais internos e **nunca avisar o cliente**.
$md$, minutes = 16, updated_at = now() where id = 'af09142c-1c1f-40d8-b0c2-0464066ebd25';
update lessons set content_md = $md$Renda fixa é um **empréstimo**: o investidor empresta dinheiro a um emissor (governo, banco ou empresa) e recebe juros conforme regras definidas no momento da compra. "Fixa" não quer dizer que o retorno é garantido ou que o preço não oscila; quer dizer que a **forma de remuneração** é conhecida desde o início.

## Formas de remuneração
| Tipo | Como rende | Faz sentido quando |
|---|---|---|
| **Pós-fixado** | Percentual de um indexador, como 100% do CDI ou a Selic | Juros tendem a subir; objetivos de curto prazo e reserva |
| **Prefixado** | Taxa definida na compra (ex.: 12% ao ano) | O investidor acredita que os juros vão cair; quer saber exatamente quanto terá no vencimento |
| **Híbrido (indexado à inflação)** | Inflação (IPCA) + taxa fixa (ex.: IPCA + 6%) | Objetivos de longo prazo, proteção do poder de compra |

## Títulos públicos federais (Tesouro Direto)
Emitidos pelo **Tesouro Nacional** para financiar a dívida pública. São considerados o ativo de **menor risco de crédito** da economia brasileira. Podem ser comprados a partir de valores baixos pelo Tesouro Direto, por meio de uma instituição habilitada.

| Título | Sigla | Remuneração | Fluxo |
|---|---|---|---|
| Tesouro Selic | **LFT** | Selic | Tudo no vencimento |
| Tesouro Prefixado | **LTN** | Taxa fixa | Tudo no vencimento |
| Tesouro Prefixado com juros semestrais | **NTN-F** | Taxa fixa | Cupons semestrais |
| Tesouro IPCA+ | **NTN-B Principal** | IPCA + taxa | Tudo no vencimento |
| Tesouro IPCA+ com juros semestrais | **NTN-B** | IPCA + taxa | Cupons semestrais |

Também existem o **Tesouro RendA+** (renda mensal para aposentadoria) e o **Tesouro Educa+** (renda mensal para custear estudos), ambos atrelados ao IPCA.

O Tesouro Direto cobra **taxa de custódia da B3** (0,20% ao ano sobre o valor investido, com isenção para Tesouro Selic até um limite de saldo). Há **recompra diária** pelo Tesouro, a preço de mercado.

## Títulos privados bancários
- **CDB (Certificado de Depósito Bancário):** principal forma de captação dos bancos. Pode ser pós, pré ou híbrido, com ou sem liquidez diária. **Coberto pelo FGC**. Tributado pela tabela regressiva.
- **RDB (Recibo de Depósito Bancário):** parecido com o CDB, mas **intransferível** (não pode ser negociado com outra pessoa). Comum em financeiras e cooperativas.
- **LCI e LCA (Letras de Crédito Imobiliário e do Agronegócio):** o banco usa os recursos para financiar os setores imobiliário e agro. **Isentas de IR para pessoa física**, **cobertas pelo FGC** e com **prazo mínimo de resgate** (carência) definido pelo CMN.
- **LF (Letra Financeira):** papel de longo prazo, com valor mínimo alto, voltado a investidores mais sofisticados. **Sem FGC**.
- **Poupança:** isenta de IR para pessoa física, coberta pelo FGC, rendimento creditado no **aniversário** mensal. Regra:
  - Se a Selic estiver **acima de 8,5% ao ano**: rende **0,5% ao mês + TR**.
  - Se estiver **igual ou abaixo de 8,5%**: rende **70% da Selic + TR**.
  - Resgatar antes do aniversário faz perder o rendimento do mês.

## Títulos privados corporativos
- **Debêntures:** dívida emitida por empresas (sociedades por ações) para financiar projetos e operações. **Não têm FGC**: o risco é o da empresa. Podem ter garantia real, flutuante, quirografária (sem garantia) ou ser subordinadas.
  - **Debêntures incentivadas (Lei 12.431):** financiam infraestrutura e são **isentas de IR para pessoa física**.
  - **Conversíveis:** podem virar ações da empresa. **Permutáveis:** podem virar ações de **outra** empresa.
- **CRI e CRA (Certificados de Recebíveis Imobiliários e do Agronegócio):** títulos de **securitização**. Uma securitizadora compra recebíveis (aluguéis, financiamentos, vendas de safra) e emite certificados lastreados neles. **Isentos de IR para pessoa física**, **sem FGC**.
- **Nota comercial:** dívida de curto/médio prazo que pode ser emitida também por sociedades limitadas.

## Riscos da renda fixa
- **Risco de crédito:** o emissor não pagar. Avaliado por **agências de rating**. Quanto pior o rating, maior a taxa que o emissor precisa oferecer.
- **Risco de mercado:** o preço do título oscilar com os juros (marcação a mercado).
- **Risco de liquidez:** não conseguir vender antes do vencimento, ou vender com desconto.

## Marcação a mercado
O preço de um título muda todos os dias conforme as taxas de juros negociadas no mercado. A regra é **inversa**:
- **Juros sobem** → títulos prefixados e IPCA+ já comprados **perdem valor**.
- **Juros caem** → esses títulos **ganham valor**.

Quanto **mais longo** o prazo do título, **maior** a oscilação. O Tesouro Selic quase não oscila porque acompanha a própria taxa básica.

> **Exemplo:** um cliente comprou Tesouro Prefixado 2031 a 12% ao ano. Meses depois, os juros de mercado sobem para 14%. Se ele vender agora, receberá menos do que se mantivesse até o vencimento, quando recebe exatamente a taxa contratada. Se os juros tivessem caído para 10%, a venda antecipada daria lucro acima dos 12%.

## Na prova
- **Pós-fixado** para reserva e cenário de alta de juros; **prefixado** quando se espera queda; **IPCA+** para longo prazo e proteção da inflação.
- **Isentos de IR para PF:** poupança, **LCI, LCA, CRI, CRA e debêntures incentivadas**. Destes, só **poupança, LCI e LCA** têm FGC.
- Juros sobem → prefixado e IPCA+ **caem de preço**. Quem leva ao vencimento recebe a taxa contratada.
- **Tesouro Selic (LFT)** é o título público mais indicado para reserva de emergência: liquidez diária e baixa oscilação.
- Poupança: **0,5% a.m. + TR** se Selic > 8,5%; senão **70% da Selic + TR**. Resgate antes do aniversário perde o rendimento do mês.
$md$, minutes = 24, updated_at = now() where id = '13903be1-52bc-4a07-a230-5331eee19070';
update lessons set content_md = $md$Tributação é uma das partes que mais caem na CPA, quase sempre em forma de cálculo ou de comparação entre produtos. O método é sempre o mesmo: **identifique o produto**, depois **o prazo**, depois **quem é o investidor** (pessoa física ou jurídica).

## Imposto de Renda na renda fixa: tabela regressiva
Vale para CDB, RDB, Tesouro Direto, debêntures comuns, LF e fundos de renda fixa de longo prazo.

| Prazo da aplicação | Alíquota sobre o rendimento |
|---|---|
| Até 180 dias | **22,5%** |
| De 181 a 360 dias | **20%** |
| De 361 a 720 dias | **17,5%** |
| Acima de 720 dias | **15%** |

- O imposto incide **só sobre o rendimento**, nunca sobre o valor aplicado.
- É **retido na fonte** pela instituição no resgate, vencimento ou pagamento de cupom. O investidor não precisa pagar DARF.
- Em títulos com **cupom semestral** (NTN-B, NTN-F), cada cupom é tributado pela alíquota correspondente ao tempo desde a compra.

> **Exemplo:** R$ 10.000 aplicados em CDB rendem R$ 1.200 em 400 dias. Alíquota de 17,5% sobre R$ 1.200 = R$ 210 de IR. O cliente recebe R$ 10.990.

## IOF
Incide sobre o rendimento de resgates feitos em **menos de 30 dias** da aplicação. A alíquota é **regressiva**: começa em **96%** do rendimento no primeiro dia e **zera no 30º dia**. O IOF é calculado **antes** do IR (o IR incide sobre o rendimento já descontado do IOF).

Poupança, LCI e LCA com carência cumprida não pagam IOF na prática; ações e fundos de ações também não.

## Investimentos isentos para pessoa física
**Poupança, LCI, LCA, CRI, CRA, debêntures incentivadas** e cotas de **FII** (rendimentos distribuídos, cumpridas as condições legais). Na **pessoa jurídica**, a regra geral é tributar.

## Fundos de investimento
**Come-cotas:** antecipação semestral do IR, cobrada no **último dia útil de maio e de novembro**, pela redução da quantidade de cotas. Usa a **menor alíquota** do tipo de fundo:
| Tipo de fundo | Come-cotas | Alíquota final no resgate |
|---|---|---|
| **Longo prazo** (carteira com prazo médio > 365 dias) | 15% | Tabela regressiva completa (22,5% a 15%) |
| **Curto prazo** (prazo médio ≤ 365 dias) | 20% | 22,5% até 180 dias, 20% depois |
| **Ações** (mínimo de 67% em ações) | **Não tem** | **15%** no resgate, qualquer prazo |

No resgate, o administrador cobra a **diferença** entre a alíquota final e o que já foi antecipado no come-cotas.

**Compensação de prejuízo:** perdas em um fundo podem ser compensadas com ganhos futuros **no mesmo fundo** ou em fundos do mesmo tipo administrados pela mesma instituição.

**Fundos fechados** e os fundos exclusivos passaram a ter regras de come-cotas pela Lei 14.754/2023, que encerrou o diferimento do imposto nesses veículos.

## Ações e renda variável
- **Operações comuns (swing trade):** **15%** sobre o ganho líquido do mês.
- **Day trade:** **20%** sobre o ganho líquido do mês.
- **Isenção:** vendas de ações no **mercado à vista** de até **R$ 20 mil no mês** (soma das vendas, não do lucro) são isentas. A isenção **não vale** para day trade, ETFs, BDRs nem FIIs.
- **Recolhimento:** o próprio investidor paga por **DARF** até o último dia útil do mês seguinte. Há uma retenção na fonte simbólica, o "dedo-duro": **0,005%** sobre vendas comuns e **1%** sobre o ganho no day trade, que pode ser descontada do imposto devido.
- **Prejuízos** podem ser compensados com lucros futuros, mas **day trade só compensa com day trade**.
- **FII:** ganho na venda da cota tributado a **20%**, sem isenção de R$ 20 mil.

## Proventos
- **Juros sobre capital próprio (JCP):** tributados na fonte. A alíquota, historicamente 15%, foi elevada; confira a regra vigente no material oficial do programa.
- **Dividendos:** desde **2026**, há retenção na fonte de **10%** sobre o valor que ultrapassar **R$ 50 mil por mês** pagos por uma mesma empresa a uma mesma pessoa física. Abaixo disso, seguem isentos na fonte.

## Na prova
- Primeiro o **produto**, depois o **prazo**: a alíquota sai dessas duas informações.
- Tabela regressiva: **22,5 / 20 / 17,5 / 15**, com cortes em **180, 360 e 720 dias**. Incide **só sobre o rendimento**.
- **IOF** só em resgates com menos de **30 dias**, regressivo, e é cobrado **antes** do IR.
- **Come-cotas** em **maio e novembro**: 15% (longo prazo) ou 20% (curto prazo). **Fundo de ações não tem come-cotas** e paga 15% no resgate.
- Ações: **15%** comum, **20%** day trade, isenção para vendas até **R$ 20 mil/mês** no à vista, recolhimento por **DARF** pelo próprio investidor.
$md$, minutes = 20, updated_at = now() where id = '8d281add-7cbf-4631-96d9-ac405abfd80b';
update lessons set content_md = $md$## Fundos de investimento
Um fundo é uma **comunhão de recursos**: vários investidores compram **cotas** e um gestor profissional decide onde aplicar o dinheiro, seguindo uma política descrita no regulamento. O fundo tem CNPJ próprio e patrimônio separado das instituições que o administram, o que protege o cotista se uma delas quebrar.

**Vantagens:** gestão profissional, diversificação com pouco dinheiro, acesso a ativos que o investidor sozinho não alcançaria, liquidez organizada.
**Desvantagens:** taxas, come-cotas (em vários tipos), o investidor não escolhe os ativos, **sem cobertura do FGC**.

### Quem faz o quê
- **Administrador fiduciário:** responsável legal pelo fundo perante a CVM; cuida do funcionamento, cálculo da cota, registros e prestadores.
- **Gestor:** escolhe e negocia os ativos da carteira, dentro da política de investimento.
- **Custodiante:** guarda os ativos e controla a movimentação.
- **Distribuidor:** oferece as cotas ao investidor, faz o suitability e presta o atendimento. **É aqui que o profissional CPA atua.**
- **Auditor independente:** audita as demonstrações contábeis anualmente.

### Resolução CVM 175
Marco regulatório dos fundos desde 2023. Pontos que caem:
- Um fundo pode ter **classes** de cotas com patrimônios segregados e **subclasses** com regras diferentes (ex.: taxa, público-alvo).
- O regulamento pode prever **responsabilidade limitada** do cotista ao valor investido. Sem essa previsão, o cotista pode ter de cobrir patrimônio negativo.
- **Documentos:** **regulamento** (regras), **lâmina** de informações essenciais (resumo para o investidor de varejo) e **termo de adesão e ciência de risco**.

### Classificação
**CVM:** **renda fixa**, **ações**, **cambial** e **multimercado**, além de categorias específicas como **FII** (imobiliário), **Fiagro**, **FIDC** (direitos creditórios) e **FIP** (participações).
- **Renda fixa:** ao menos 80% em ativos ligados à variação de juros ou inflação. O **fundo DI** busca acompanhar o CDI.
- **Ações:** ao menos 67% em ações e ativos relacionados.
- **Cambial:** ao menos 80% ligado a moeda estrangeira.
- **Multimercado:** combina vários fatores de risco sem compromisso de concentração.

**ANBIMA** detalha a classificação em níveis (ex.: Renda Fixa Duração Baixa Grau de Investimento; Ações Indexadas; Multimercado Macro), ajudando a comparar fundos parecidos.

### Gestão ativa x passiva
- **Passiva (indexada):** replica um índice, como o Ibovespa. Taxas menores.
- **Ativa:** tenta **superar** um benchmark. Taxas maiores e possibilidade de performance.

### Taxas
- **Administração** (e de gestão): percentual **ao ano** sobre o patrimônio, cobrado diariamente na cota, **mesmo que o fundo perca**.
- **Performance:** percentual sobre o que **exceder** o benchmark, normalmente com **linha d'água** (só cobra se superar o maior valor de cota já atingido na última cobrança).
- **Ingresso e saída:** possíveis, mas raras em fundos de varejo.

### Cota, aplicação e resgate
- **Abertos:** o cotista resgata conforme regras de **cotização** (data em que a cota é calculada) e **liquidação** (data em que o dinheiro cai). Ex.: D+30 de cotização, D+2 de liquidação.
- **Fechados:** não há resgate a pedido; o cotista sai vendendo as cotas no mercado secundário ou no fim do prazo do fundo.
- **Cota de abertura:** calculada com base no fechamento do dia anterior, comum em fundos DI.
- **Cota de fechamento:** calculada ao fim do dia, usada em fundos de ações e multimercados.

## Renda variável
O retorno **não é conhecido** na compra: depende dos resultados da empresa e do mercado.

**Ações**
- **Ordinárias (ON):** dão direito a **voto** em assembleia.
- **Preferenciais (PN):** prioridade no recebimento de **dividendos** e no reembolso de capital; em geral sem voto.
- **Units:** pacotes de ações ON e PN negociados juntos.

**Proventos**
- **Dividendos:** parte do lucro distribuída aos acionistas. Pela Lei das S.A., há **dividendo mínimo obrigatório** definido no estatuto (na falta de regra, 50% do lucro líquido ajustado).
- **Juros sobre capital próprio (JCP):** outra forma de remunerar o acionista, dedutível para a empresa.
- **Bonificação:** novas ações distribuídas gratuitamente por incorporação de reservas.
- **Desdobramento (split):** divide cada ação em várias, reduzindo o preço unitário sem mudar o valor total. **Grupamento** é o inverso.
- **Direito de subscrição:** preferência para comprar novas ações emitidas.

**Outros ativos de bolsa**
- **ETFs:** fundos de índice negociados como ações. Diversificação com custo baixo.
- **BDRs:** recibos de ações estrangeiras negociados na B3.
- **FIIs:** fundos imobiliários listados; distribuem rendimentos geralmente mensais.

**Índices:** o **Ibovespa** é o principal índice de ações da B3; o **IFIX** mede os fundos imobiliários.

**Riscos:** volatilidade de preço, risco do negócio, risco de liquidez em ações pouco negociadas. **Sem FGC** e sem garantia de retorno.

## Na prova
- Distribuidor faz o **suitability**; gestor escolhe os ativos; administrador responde legalmente pelo fundo.
- **Fundos não têm FGC**, nem os de renda fixa que compram CDB.
- Taxa de **administração** é cobrada sempre; a de **performance** só sobre o que superar o benchmark, respeitando a **linha d'água**.
- Fundo **fechado** não tem resgate: o cotista vende a cota no secundário.
- **ON** = voto; **PN** = preferência em dividendos. **Desdobramento** não muda o valor investido.
$md$, minutes = 22, updated_at = now() where id = 'de45211d-74b7-4f49-ba5e-9cfde2944ddb';
update lessons set content_md = $md$## Para que serve
A previdência complementar acumula recursos no **longo prazo** para complementar a aposentadoria do regime oficial (INSS ou regime próprio dos servidores). Existem dois mundos:
- **Previdência aberta:** vendida por seguradoras e entidades abertas a qualquer pessoa. Regulada pelo **CNSP** e fiscalizada pela **Susep**. É onde estão o **PGBL** e o **VGBL**.
- **Previdência fechada:** os fundos de pensão, restritos a empregados de uma empresa ou membros de uma associação. Regulada pelo **CNPC** e fiscalizada pela **Previc**.

Os recursos de PGBL e VGBL são aplicados em **FIEs (Fundos de Investimento Especialmente Constituídos)**, geridos conforme o perfil escolhido (renda fixa, multimercado, com parcela em ações etc.).

## PGBL x VGBL
| | **PGBL** | **VGBL** |
|---|---|---|
| Natureza | Plano de previdência | Seguro de pessoas com cobertura por sobrevivência |
| Indicado para | Quem faz a declaração **completa** do IR | Quem faz a declaração **simplificada**, é isento, ou já usou o limite do PGBL |
| Benefício fiscal | Deduz as contribuições até **12% da renda bruta tributável** anual, desde que contribua para o regime oficial | Nenhum na contribuição |
| Base do IR no resgate | **Valor total** (aportes + rendimentos) | **Só os rendimentos** |

A lógica: no PGBL o imposto foi **adiado** (o valor deduzido não foi tributado na época), então tudo é tributado na saída. No VGBL não houve benefício na entrada, então só o ganho é tributado.

> **Exemplo:** renda bruta tributável de R$ 150.000 por ano, declaração completa. O cliente pode aportar até R$ 18.000 no PGBL e deduzir esse valor da base do IR. Se quiser aportar mais, o excedente faz mais sentido no **VGBL**.

## Regimes de tributação
Escolhidos pelo participante, e a decisão pode ser feita até o momento do **primeiro resgate ou recebimento do benefício**. Depois de optar pelo regressivo, não é possível voltar.

**Progressivo compensável**
- Segue a **tabela progressiva** do IR da pessoa física.
- Nos resgates, há retenção de **15% na fonte**, ajustada na declaração anual.
- Bom para quem terá **renda baixa** na aposentadoria ou pode precisar resgatar em pouco tempo.

**Regressivo (definitivo)**
| Tempo de cada aporte | Alíquota |
|---|---|
| Até 2 anos | **35%** |
| 2 a 4 anos | 30% |
| 4 a 6 anos | 25% |
| 6 a 8 anos | 20% |
| 8 a 10 anos | 15% |
| Acima de 10 anos | **10%** |

O prazo conta **por aporte**, com o sistema PEPS (o primeiro que entra é o primeiro que sai). O imposto é **definitivo**: não volta à declaração para ajuste. Bom para quem vai deixar o dinheiro por **muitos anos**.

## Fases e benefícios
- **Acumulação (diferimento):** período em que o participante faz contribuições (mensais ou esporádicas).
- **Concessão (benefício):** o participante recebe o dinheiro, seja por **resgate** (total ou parcial), seja por **renda**:
  - **Renda vitalícia:** paga enquanto o participante viver.
  - **Renda por prazo certo:** paga por um número definido de anos.
  - **Renda vitalícia reversível:** após a morte, continua sendo paga a um beneficiário.
- **Carência:** prazo mínimo entre resgates, previsto no regulamento.

## Taxas
- **Taxa de carregamento:** percentual sobre os aportes, para cobrir despesas comerciais. Hoje é rara e negociável.
- **Taxa de administração:** cobrada sobre o patrimônio do fundo, como em qualquer fundo.

## Vantagens que a prova cobra
- **Portabilidade:** transferir o saldo para outro plano ou seguradora **sem incidência de IR**, desde que entre planos de mesma natureza (PGBL para PGBL, VGBL para VGBL).
- **Sem come-cotas:** o imposto só é cobrado no resgate, o que deixa mais dinheiro rendendo.
- **Sucessão:** os valores vão diretamente aos **beneficiários indicados** no plano, em geral **sem passar por inventário**, o que dá agilidade à família.
- **Planejamento:** possibilidade de aportes regulares e de escolher o perfil de risco do FIE.

## Na prova
- **PGBL** para quem faz a declaração **completa**, deduzindo até **12%** da renda bruta; IR no resgate sobre o **total**.
- **VGBL** para declaração simplificada ou isentos; IR no resgate **só sobre o rendimento**.
- **Regressivo:** de **35%** a **10%**, caindo 5 pontos a cada 2 anos, contados **por aporte**. Ideal para prazo longo.
- Escolha do regime até o **primeiro resgate**; quem vai para o regressivo **não volta**.
- **Portabilidade sem IR**, **sem come-cotas** e transmissão aos beneficiários **sem inventário**.
$md$, minutes = 20, updated_at = now() where id = '5da8a979-0afe-4e8f-a7d5-a709e8abebb6';
update lessons set content_md = $md$O profissional que atende o cliente não fala só de investimento. Entender o crédito é essencial para uma orientação responsável: muitas vezes a melhor "aplicação" é quitar uma dívida cara.

## Conceitos-chave
- **Taxa de juros:** o preço do dinheiro emprestado, expressa ao mês ou ao ano.
- **CET (Custo Efetivo Total):** soma juros, **tarifas, tributos (IOF), seguros** e demais encargos. É obrigatório informá-lo ao cliente antes da contratação e é o número certo para **comparar ofertas**. Duas propostas com a mesma taxa podem ter CETs bem diferentes.
- **Garantia:** reduz o risco do credor e, por isso, costuma reduzir os juros.
  - **Alienação fiduciária:** o bem (imóvel, veículo) fica em nome do credor até a quitação.
  - **Hipoteca:** o bem fica com o devedor, mas vinculado à dívida.
  - **Aval e fiança:** um terceiro se compromete a pagar.
  - **Desconto em folha:** a parcela é descontada do salário ou benefício.
- **Amortização:** a parte da parcela que reduz o saldo devedor; o restante são juros.
- **Portabilidade de crédito:** o cliente pode transferir a dívida para outra instituição que ofereça condições melhores, sem custo de transferência.
- **Liquidação antecipada:** o cliente tem direito a quitar antes e receber **desconto proporcional dos juros** futuros.

## Modalidades, da mais cara para a mais barata (em geral)
1. **Rotativo do cartão de crédito:** acionado quando se paga menos que o total da fatura. Tem regras para limitar o tempo de permanência e os encargos totais, mas segue sendo uma das linhas mais caras do mercado.
2. **Cheque especial:** limite pré-aprovado na conta. Os juros têm teto regulatório, mas continuam altos. Só para emergências de poucos dias.
3. **Crédito pessoal sem garantia.**
4. **Crédito consignado:** desconto em folha de pagamento ou benefício do INSS. Juros bem menores pelo baixo risco; há limite de comprometimento da renda (margem consignável).
5. **Financiamento de veículos (CDC)** e **crédito com garantia de imóvel (home equity)**.
6. **Financiamento imobiliário:** prazos de até 30 a 35 anos e as menores taxas para pessoa física.
   - **SFH (Sistema Financeiro da Habitação):** regras específicas, limite de valor do imóvel e possibilidade de usar o **FGTS**.
   - **SFI (Sistema de Financiamento Imobiliário):** imóveis fora dos limites do SFH, regras mais livres.

**Outras formas de crédito:** **consórcio** (grupo que contribui mensalmente e é contemplado por sorteio ou lance, com taxa de administração em vez de juros; regulado pelo BCB), **leasing** (arrendamento mercantil), **antecipação do saque-aniversário do FGTS** e **microcrédito**.

## Sistemas de amortização
| | **SAC** | **Price** |
|---|---|---|
| Amortização | **Constante** | Crescente |
| Parcela | **Decrescente** (começa mais alta) | **Fixa** |
| Juros no início | Menores que na Price | Maior parte da parcela |
| Total de juros pago | **Menor** | Maior |
| Saldo devedor | Cai mais rápido | Cai devagar no início |

> **Exemplo:** num financiamento de R$ 300 mil em 360 meses, no SAC a amortização é sempre R$ 300.000 ÷ 360 ≈ R$ 833 por mês, e os juros caem conforme o saldo diminui. Na Price, a parcela é igual do primeiro ao último mês.

## Superendividamento
A **Lei 14.181/2021** criou regras de prevenção e tratamento do superendividamento: dever de informar claramente o custo do crédito, proibição de assédio na oferta e possibilidade de **repactuação** das dívidas com preservação do **mínimo existencial** do consumidor.

## Postura na orientação
Antes de recomendar um investimento, pergunte sobre dívidas. Quitar um rotativo de cartão que cobra juros altíssimos "rende" mais do que qualquer aplicação conservadora. Também é papel do profissional explicar o CET, alertar para parcelas que comprometem demais a renda e sugerir trocar dívida cara por barata (portabilidade, consignado).

## Na prova
- Compare crédito pelo **CET**, não pela taxa de juros isolada.
- **Rotativo e cheque especial** são as linhas mais caras: só para emergência, nunca solução.
- **SAC:** parcela decrescente, amortização constante, **menos juros no total**. **Price:** parcela fixa.
- Quitação antecipada dá direito a **desconto proporcional dos juros**; portabilidade de crédito é direito do cliente.
- Cliente com dívida cara e dinheiro aplicado: a orientação adequada costuma ser **quitar a dívida primeiro**.
$md$, minutes = 16, updated_at = now() where id = '5e89c1d7-a901-46c5-a1c9-8998d7877410';
update lessons set content_md = $md$## Contas
- **Conta de depósito à vista (conta corrente):** movimentação livre por cheques, cartões, transferências e débitos. Saldo coberto pelo FGC.
- **Conta de depósito de poupança:** conta própria da caderneta, com rendimento no aniversário.
- **Conta de pagamento:** oferecida por **instituições de pagamento** (fintechs, carteiras digitais). Pode ser **pré-paga** (o cliente deposita antes de gastar) ou **pós-paga** (cartão de crédito). O saldo fica em **patrimônio separado** da instituição, aplicado em títulos públicos ou no BCB, o que o protege em caso de quebra. **Não** tem cobertura do FGC.
- **Conta-salário:** aberta pelo empregador para pagar salários. Só recebe esses créditos, e o trabalhador pode **transferir o valor sem custo** para outra conta de sua titularidade (portabilidade de salário).

## Abertura e encerramento
A abertura exige identificação completa do cliente (KYC) e atualização cadastral periódica. O cliente pode **encerrar** a conta a qualquer momento, e a instituição deve informar pendências e prazos.

## Tarifas e serviços essenciais
Os bancos devem oferecer gratuitamente um pacote de **serviços essenciais** para pessoas físicas, que inclui, por exemplo:
- Fornecimento de **cartão de débito**;
- Número mínimo de **saques** e **transferências** por mês;
- **Extratos** mensais e consulta pela internet;
- Compensação de cheques e algumas folhas de cheque.

Além disso, existem os **serviços prioritários** (tarifas padronizadas pelo BCB) e os **pacotes padronizados**. Toda tarifa precisa estar na **tabela divulgada** pela instituição. O cliente pode optar por pagar só o que usa, sem aderir a pacote.

## Meios de pagamento
| Meio | Características |
|---|---|
| **Pix** | Instantâneo, 24 horas, 7 dias, gerido pelo BCB. Chaves (CPF, celular, e-mail, aleatória). Gratuito para pessoa física na maioria das transações. |
| **TED** | Transferência no mesmo dia, em horário definido. Liquidada pelo STR. |
| **Boleto** | Pagamento de cobranças. Pode ter vencimento, multa e juros. |
| **Débito automático** | Autorização para a conta pagar contas recorrentes. Pode ser cancelado pelo cliente. |
| **Cartão de débito** | Retira direto da conta. |
| **Cartão de crédito** | Paga na fatura, com prazo; atraso leva ao rotativo. |
| **Cartão pré-pago** | Carregado antes do uso, sem vínculo a conta corrente. |

**Mecanismos de segurança do Pix:** limites para transações noturnas, **MED (Mecanismo Especial de Devolução)** para casos de fraude ou falha operacional e possibilidade de ajustar limites pelo aplicativo.

## Canais de atendimento
- **SAC:** primeiro canal para reclamações, dúvidas e cancelamentos.
- **Ouvidoria:** segunda instância, para quando o SAC não resolveu. Prazo de resposta de até **10 dias úteis**.
- **Banco Central (canal de reclamações)** e **consumidor.gov.br:** quando a instituição não resolve.

## Golpes e segurança
Orientar o cliente é parte do trabalho:
- Banco **nunca** pede senha, token, código recebido por SMS ou transferência para uma "conta de segurança".
- Desconfiar de urgência, links por mensagem e centrais falsas.
- Em caso de golpe com Pix, **contatar a instituição imediatamente** para acionar o MED e registrar boletim de ocorrência.

## Na prova
- **Conta de pagamento** não tem FGC, mas o saldo fica **segregado** e protegido em caso de quebra da instituição.
- **Conta-salário:** o trabalhador pode transferir o salário **sem custo** para outra conta de sua titularidade.
- Existe um pacote de **serviços essenciais gratuitos**; tarifa só se estiver na **tabela divulgada**.
- Caminho de reclamação: **SAC → Ouvidoria → BCB/consumidor.gov.br**.
- Banco **nunca pede senha ou transferência** para conta segura. Golpe com Pix: acionar o **MED** rapidamente.
$md$, minutes = 14, updated_at = now() where id = '8614e16d-49ee-482e-9c54-18cd3c9b0663';
update lessons set content_md = $md$Seguros transferem um **risco** do cliente para uma seguradora em troca de um pagamento. Para o profissional CPA, o importante é saber **qual necessidade cada produto atende** e os termos que aparecem no contrato.

## Vocabulário
- **Segurado:** quem tem o interesse protegido.
- **Estipulante:** quem contrata o seguro em nome de um grupo (ex.: empresa para os funcionários).
- **Beneficiário:** quem recebe a indenização em caso de sinistro (no seguro de vida, quem o segurado indicou).
- **Prêmio:** o valor que o segurado paga pelo seguro.
- **Sinistro:** o evento coberto que aconteceu.
- **Indenização:** o valor que a seguradora paga quando ocorre o sinistro.
- **Capital segurado / importância segurada:** valor máximo que a seguradora pagará.
- **Franquia:** parte do prejuízo que fica com o segurado (comum em automóvel e residencial).
- **Carência:** período inicial em que algumas coberturas ainda não valem.
- **Apólice:** o documento do contrato.
- **Corretor de seguros:** intermediário habilitado e registrado na Susep.

## Seguro de vida
Protege a **renda da família** em caso de morte ou invalidez do segurado. Pode ser individual ou em grupo, temporário ou vitalício.

**Coberturas comuns**
- **Morte** (natural ou acidental);
- **Invalidez permanente** total ou parcial, por acidente ou doença;
- **Doenças graves** (diagnóstico de doenças listadas na apólice);
- **Diária por incapacidade temporária** e **assistência funeral**.

**Pontos que a prova cobra**
- A indenização vai diretamente aos **beneficiários indicados**, **não entra em inventário** e **não é considerada herança** para fins legais.
- A indenização do seguro de vida é, em regra, **isenta de IR** para o beneficiário.
- Sem beneficiário indicado, a lei divide metade para o cônjuge e metade para os herdeiros.
- Omitir informações relevantes na contratação (como doenças preexistentes) pode levar à **perda do direito** à indenização.

## Seguros patrimoniais
Protegem **bens** contra danos e perdas.
- **Residencial:** incêndio, raio, explosão, roubo, danos elétricos, responsabilidade civil.
- **Automóvel:** colisão, roubo e furto, terceiros (danos materiais e corporais).
- **Empresarial:** estrutura, estoque, lucros cessantes.
- **Responsabilidade civil:** danos causados a terceiros.

Princípio importante: o seguro patrimonial **repõe a perda**, não serve para lucrar. Por isso a indenização é limitada ao **prejuízo efetivo** e ao capital segurado.

## Seguro prestamista
Quita ou amortiza uma **dívida** (financiamento, consignado) se o devedor morrer ou ficar inválido. O beneficiário é o **credor**. O cliente tem direito de **escolher** a seguradora e não pode ser obrigado a contratar o seguro da própria instituição: isso seria **venda casada**, proibida pelo Código de Defesa do Consumidor.

## Capitalização
**Não é investimento nem seguro.** É um produto em que o cliente guarda dinheiro por um prazo e concorre a **sorteios**. Ao final, recebe de volta o valor guardado (ou parte dele), corrigido por um índice. Se resgatar **antes do prazo**, pode receber **menos do que pagou**. Regulada pela Susep.

## Uma necessidade, um produto
| Objetivo do cliente | Produto adequado |
|---|---|
| Proteger a família se faltar a renda | **Seguro de vida** |
| Acumular para a aposentadoria | **Previdência** (PGBL/VGBL) |
| Proteger casa, carro ou empresa | **Seguro patrimonial** |
| Garantir a quitação de uma dívida | **Prestamista** |
| Fazer reserva com chance de prêmio, aceitando render pouco | **Capitalização** |
| Fazer o dinheiro render | **Investimento**, não seguro nem capitalização |

## Na prova
- **Seguro de vida** protege a família; indenização vai aos **beneficiários**, **sem inventário** e não é herança.
- **Previdência** acumula; **seguro** protege. Não troque um pelo outro na recomendação.
- **Capitalização** não é investimento: pode devolver **menos** do que foi pago no resgate antecipado.
- Condicionar crédito à compra de seguro ou capitalização é **venda casada**, prática proibida.
- **Franquia** fica com o segurado; **prêmio** é o que ele paga; **indenização** é o que recebe.
$md$, minutes = 16, updated_at = now() where id = '5876e68e-9f98-41b9-af8d-0b868afe47e9';
update lessons set content_md = $md$Finanças pessoais é a base de qualquer orientação. Antes de falar em produto, o profissional precisa entender como o cliente ganha, gasta, se endivida e poupa.

## Orçamento
Organize **renda** e **despesas**:
- **Despesas fixas:** repetem todo mês com valor parecido (aluguel, escola, plano de saúde).
- **Despesas variáveis:** mudam conforme o uso (alimentação fora, lazer, combustível).
- **Despesas eventuais:** acontecem algumas vezes por ano (IPVA, IPTU, material escolar). Devem ser provisionadas mês a mês.

A regra é simples: **gastar menos do que ganha** e dar um destino ao que sobra. Um método conhecido divide a renda líquida em necessidades, desejos e poupança (por exemplo, 50/30/20), mas o percentual certo depende da realidade de cada pessoa.

**Fluxo de caixa:** acompanhar entradas e saídas ao longo do tempo mostra se a pessoa vive no azul, e onde estão os vazamentos.

**Balanço patrimonial pessoal:** **ativos** (o que tem: imóveis, investimentos, veículos) menos **passivos** (o que deve: financiamentos, cartões). O resultado é o **patrimônio líquido**.

## Juros simples e compostos
- **Simples:** os juros incidem sempre sobre o valor inicial.
- **Compostos:** os juros incidem sobre o valor acumulado, ou seja, **rendimento sobre rendimento**. É o regime usado no mercado financeiro.

**Fórmula:** VF = VP × (1 + i)ⁿ

> **Exemplo:** R$ 10.000 a 1% ao mês por 24 meses. Juros simples: R$ 12.400. Juros compostos: 10.000 × 1,01²⁴ ≈ **R$ 12.697**. A diferença cresce muito com o tempo.

O tempo é o maior aliado de quem investe: começar cedo, mesmo com pouco, costuma valer mais do que aportar muito tarde. O mesmo efeito trabalha **contra** quem deve: dívidas no rotativo crescem em ritmo composto.

**Taxas equivalentes:** 1% ao mês **não** é 12% ao ano. Em juros compostos, 1% a.m. equivale a 1,01¹² − 1 ≈ **12,68% a.a.**

## Inflação e ganho real
Inflação é a perda de poder de compra do dinheiro. Um investimento só enriquece de verdade se render **acima da inflação**.

**Taxa real = (1 + nominal) ÷ (1 + inflação) − 1**

Se uma aplicação rende 10% e a inflação é 5%, o ganho real é 1,10 ÷ 1,05 − 1 ≈ **4,76%**, e não 5%. Deixar dinheiro parado na conta corrente significa ganho real **negativo**.

## Reserva de emergência
- Cobre imprevistos: perda de emprego, problema de saúde, conserto urgente.
- Tamanho de referência: **3 a 6 meses de despesas**. Autônomos, profissionais com renda variável ou quem tem dependentes costumam precisar de mais (até 12 meses).
- Características obrigatórias: **liquidez diária** e **baixo risco**. A rentabilidade é secundária.
- Exemplos adequados: **Tesouro Selic**, **CDB com liquidez diária** de instituição sólida, **fundo DI** com taxa baixa. Poupança é aceitável, embora tenda a render menos.
- Inadequados para reserva: ações, prefixados longos (oscilam), produtos com carência, imóveis.

## Ciclo de vida financeiro
- **Início da vida profissional:** formar reserva, evitar dívidas caras, começar a investir com regularidade.
- **Fase de acumulação:** renda mais alta, objetivos maiores (imóvel, filhos), previdência e diversificação.
- **Pré-aposentadoria:** reduzir gradualmente o risco, pensar em renda futura e sucessão.
- **Aposentadoria (usufruto):** viver da renda do patrimônio, priorizando previsibilidade e liquidez.

## Ordem de prioridades financeiras
1. **Quitar dívidas caras** (rotativo, cheque especial).
2. **Montar a reserva de emergência.**
3. **Proteger** a família e o patrimônio (seguros).
4. **Planejar objetivos** de médio e longo prazo (previdência, imóvel, educação).
5. **Diversificar** conforme o perfil de risco.

## Na prova
- **Juros compostos:** rendimento sobre rendimento. 1% a.m. ≈ **12,68% a.a.**, não 12%.
- Ganho real é **divisão**, não subtração: 10% de rendimento com 5% de inflação ≈ **4,76%** real.
- **Reserva de emergência:** 3 a 6 meses de despesas, com **liquidez diária e baixo risco**. Rentabilidade vem depois.
- Ações, prefixados longos e produtos com carência **não servem** para reserva.
- Ordem: **dívidas caras → reserva → proteção → objetivos → diversificação**.
$md$, minutes = 18, updated_at = now() where id = '1e498f5b-598a-41de-8542-6b0f4a3c96cc';
update lessons set content_md = $md$A prova da ANBIMA mede **como você age no atendimento**, não só o que você sabe. Muitas questões trazem um diálogo com um cliente e pedem a fala ou a atitude mais adequada.

## O roteiro de um bom atendimento
1. **Escutar:** entender objetivos, prazos, renda, despesas, dívidas, dependentes, experiência com investimentos e como o cliente reage a perdas.
2. **Diagnosticar:** a necessidade principal é **liquidez**, **proteção**, **acumulação** ou **crédito**? Quanto tempo até o objetivo?
3. **Recomendar:** produto **adequado ao perfil e ao objetivo**, explicando **riscos, custos, liquidez e tributação** em linguagem simples.
4. **Registrar e acompanhar:** documentar a recomendação e revisar quando a vida do cliente mudar (casamento, filhos, mudança de emprego, herança).

## Objetivos e prazos
| Prazo do objetivo | Exemplos | Prioridade |
|---|---|---|
| **Curto** (até 2 anos) | Viagem, troca de carro, reserva | Liquidez e baixo risco |
| **Médio** (2 a 5 anos) | Entrada de imóvel, curso | Equilíbrio entre segurança e retorno |
| **Longo** (acima de 5 anos) | Aposentadoria, faculdade dos filhos | Pode aceitar mais oscilação em busca de retorno real |

Um mesmo cliente pode ter vários objetivos e, portanto, **carteiras diferentes para cada um**.

## Diversificação e risco
- **Não colocar todos os ovos na mesma cesta:** combinar classes de ativos, emissores, prazos e indexadores reduz o risco total.
- **Risco x retorno:** produtos com maior potencial de retorno trazem mais risco. Não existe retorno alto sem risco.
- **Risco de crédito, de mercado e de liquidez** devem ser explicados ao cliente antes da aplicação.
- **Concentração:** muito dinheiro em um só emissor pode ultrapassar o limite do FGC.

## Atitudes que a prova premia
- **Perguntar antes de oferecer.** Conhecer o cliente vem antes do produto.
- Explicar riscos e custos em **linguagem simples**, sem jargão desnecessário.
- **Dizer não** a um produto inadequado, mesmo que o cliente insista ou que haja meta comercial.
- Lembrar o cliente da **liquidez** e do **prazo** do objetivo.
- Respeitar o **suitability** e registrar a ciência do cliente quando ele escolher algo fora do perfil.
- **Acolher** o cliente em momentos de estresse (queda de mercado, perda de emprego) e orientar sem pressa.

## Atitudes que a prova pune
- **Prometer rentabilidade** ou garantir ganho em produto que não tem garantia.
- Usar **rentabilidade passada** como promessa de resultado futuro.
- **Empurrar** o produto da meta comercial sem relação com a necessidade do cliente.
- **Omitir** taxas, carência, risco ou tributação.
- Recomendar produto complexo para quem não entende o funcionamento.
- Tomar decisões pelo cliente ou operar sem autorização.

## Vieses comportamentais
O cliente nem sempre decide de forma racional. Reconhecer os vieses ajuda a orientar:
- **Aversão à perda:** a dor de perder é maior do que o prazer de ganhar o mesmo valor. Leva a vender na baixa ou a não aceitar nenhuma oscilação.
- **Excesso de confiança:** superestimar a própria capacidade de acertar o mercado.
- **Efeito manada:** seguir o que todos estão fazendo, comprando na alta.
- **Ancoragem:** prender-se a um número de referência (ex.: "só vendo quando voltar ao preço que paguei").
- **Contabilidade mental:** tratar dinheiro de forma diferente conforme a origem (ex.: gastar o bônus sem critério).

## Árvore de diálogo
Nas questões em formato de diálogo, cada fala leva a uma consequência. A melhor resposta costuma **acolher**, **perguntar** e **esclarecer**, nessa ordem. Desconfie de alternativas que vão direto ao produto sem entender a situação, ou que concordam com o cliente só para agradar.

> **Exemplo:** o cliente diz: "Vi que um fundo de ações rendeu 40% no ano passado e quero colocar toda a minha reserva nele." A resposta adequada reconhece o interesse, pergunta sobre o objetivo e o prazo do dinheiro, explica que rentabilidade passada não garante resultado futuro e que reserva de emergência precisa de liquidez e baixo risco.

## Na prova
- Ordem do atendimento: **escutar → diagnosticar → recomendar → acompanhar**.
- A melhor fala **acolhe, pergunta e esclarece**. Ir direto ao produto é sinal de alternativa errada.
- **Rentabilidade passada não garante** resultado futuro; prometer retorno é conduta punida.
- Objetivo de curto prazo pede **liquidez**; de longo prazo admite mais risco em busca de retorno real.
- **Aversão à perda** e **efeito manada** são os vieses mais cobrados em situações de mercado em queda ou em alta.
$md$, minutes = 16, updated_at = now() where id = 'ee4f59e9-8c7d-4047-9e76-da6b918eff96';
update lessons set content_md = $md$## Suitability: o dever de adequação
A **Resolução CVM 30** obriga quem recomenda produtos, realiza operações ou presta serviços de investimento a verificar se eles são **adequados** ao cliente. O Código ANBIMA de Distribuição reforça a mesma lógica para as instituições aderentes.

A análise considera três dimensões:
1. **Objetivos de investimento:** prazo, finalidade do dinheiro, preferência declarada quanto a risco.
2. **Situação financeira:** renda, patrimônio, necessidade futura de recursos (liquidez).
3. **Conhecimento:** formação, experiência com investimentos, tipos de produtos já utilizados.

Com base nisso, a instituição classifica o cliente em um **perfil** (por exemplo, conservador, moderado e arrojado; ou outra nomenclatura definida pela instituição) e os **produtos** em categorias de risco. A recomendação só é adequada quando os dois se encaixam.

**Na classificação dos produtos** a instituição considera os riscos associados (crédito, mercado, liquidez), o perfil dos emissores, a existência de garantias e os **prazos de carência**.

## Atualização e validade
- O perfil deve ser atualizado em intervalos **não superiores a 24 meses**.
- A instituição deve ter **políticas e controles internos** para verificar a aplicação do suitability e manter os registros por no mínimo **5 anos**.
- O diretor responsável deve produzir um **relatório anual** sobre a aplicação das regras.

## Se o cliente quiser algo fora do perfil
Nada impede que o cliente invista, mas a instituição deve, **antes** da primeira operação com aquela categoria de produto:
1. **Alertar** o cliente sobre a ausência ou desatualização do perfil, ou sobre a **inadequação**, informando os motivos;
2. Obter uma **declaração expressa** do cliente de que está **ciente** disso.

As mesmas regras valem quando o perfil **não existe** ou está **desatualizado**: alerta e declaração expressa antes de executar.

> **Exemplo:** uma cliente de perfil conservador quer comprar ações de uma única empresa porque leu uma notícia. O profissional deve explicar que o produto é inadequado ao seu perfil, mostrar os riscos e, se ela mantiver a decisão, registrar a declaração de ciência antes de executar a ordem. Recusar-se a executar ou executar sem alertar são condutas erradas.

## Dispensas de suitability
A verificação não é obrigatória quando o cliente:
- É **investidor qualificado**, com exceção de pessoas naturais que se tornaram qualificadas por terem mais de R$ 1 milhão em aplicações;
- É **investidor profissional** (com exceção semelhante para pessoas naturais e para clientes classificados como profissionais por patrimônio);
- É **pessoa jurídica de direito público**;
- Tem **carteira administrada discricionariamente** por um administrador autorizado pela CVM;
- Recebeu a recomendação de um **consultor de valores mobiliários autorizado** pela CVM.

Ou seja, a pessoa física que é qualificada **só pelo patrimônio** continua precisando de suitability. A dispensa por qualificação atinge principalmente instituições e profissionais certificados.

## Categorias de investidor
| Categoria | Critério | Exemplo de produtos a que tem acesso |
|---|---|---|
| **Profissional** | Mais de **R$ 10 milhões** em aplicações financeiras, com declaração por escrito; ou instituições financeiras, seguradoras, fundos, gestores e consultores autorizados | Todos, inclusive produtos restritos a profissionais |
| **Qualificado** | Mais de **R$ 1 milhão** em aplicações financeiras, com declaração por escrito; ou pessoas aprovadas em certificações reconhecidas pela CVM para atuar como agentes autônomos, administradores, analistas ou consultores, em relação aos próprios recursos | Fundos e ofertas restritos a qualificados |
| **Varejo** | Os demais investidores | Produtos destinados ao público em geral |

Todo investidor profissional também é qualificado; nem todo qualificado é profissional.

## Na prova
- Suitability olha **objetivos, situação financeira e conhecimento**. Rentabilidade desejada sozinha não define perfil.
- Atualização do perfil a cada **24 meses**, no máximo.
- Cliente quer produto fora do perfil: **alertar** e obter **declaração expressa de ciência** antes da operação. Não é proibido investir.
- Perfil **inexistente ou desatualizado** recebe o mesmo tratamento: alerta e declaração.
- **Qualificado:** acima de **R$ 1 milhão**; **profissional:** acima de **R$ 10 milhões**, ambos com declaração por escrito.
$md$, minutes = 18, updated_at = now() where id = '8d14e0f3-773e-4685-b458-99da5fb26d46';
update lessons set content_md = $md$## Código ANBIMA de Distribuição de Produtos de Investimento
Vale para as instituições que **aderem** à ANBIMA ou que assinam termo de adesão aos seus códigos. Estabelece princípios para quem distribui investimentos ao público:
- Exercer a atividade com **boa-fé, transparência, diligência e lealdade** em relação aos investidores;
- Cumprir as obrigações e **evitar práticas que induzam o investidor a erro** ou que prejudiquem a relação fiduciária;
- Divulgar informações **claras, objetivas, adequadas e não enganosas**, sem omitir riscos;
- Identificar, administrar e **mitigar conflitos de interesse**;
- Manter o **sigilo** das informações dos clientes;
- Garantir que os profissionais tenham **qualificação e certificação** adequadas às atividades.

**Material publicitário e técnico:** deve buscar a transparência, mencionar riscos e, quando trouxer rentabilidade, apresentar dados de forma comparável, com aviso de que **rentabilidade passada não é garantia de rentabilidade futura** e de que **o fundo não conta com garantia do FGC**, quando for o caso.

**Selo ANBIMA:** indica que a instituição segue o código. Não é garantia de qualidade nem de retorno do produto.

## Certificação e atuação do profissional
- A **CPA** é exigida para o profissional que atua na **distribuição de produtos de investimento** nas agências e plataformas das instituições aderentes, conforme as regras de certificação vigentes.
- A certificação tem **validade**. Para mantê-la, o profissional deve fazer a **atualização** dentro do prazo definido pela ANBIMA (por novo exame ou pelo programa de atualização, quando o profissional estiver vinculado a uma instituição).
- Atuar com certificação **vencida** em atividade que a exige é **infração** e pode gerar penalidades para a instituição e para o profissional.
- As instituições devem manter **registro** dos profissionais certificados e afastar da atividade quem não estiver regular.

## Penalidades da autorregulação
A ANBIMA pode aplicar, conforme a gravidade, **advertência pública**, **multa** e **desligamento** da instituição. Também pode firmar **termo de compromisso** em que a instituição corrige a conduta. Para o profissional, há penalidades que vão até a perda da certificação.

## Sigilo e proteção de dados
- **Sigilo bancário (Lei Complementar 105/2001):** as instituições devem manter sigilo das operações ativas e passivas e dos serviços prestados aos clientes. Há exceções legais (ordem judicial, comunicação ao Coaf, requisição da Receita Federal nos termos da lei).
- **LGPD (Lei 13.709/2018):** dados pessoais só podem ser tratados para **finalidade legítima e informada**, com **necessidade** (o mínimo de dados), **segurança** e **transparência**. O titular tem direito de acesso, correção e informação sobre o uso dos seus dados. Dados de saúde, religião, origem racial e outros são **sensíveis** e exigem cuidado redobrado.

Na prática: não comentar a situação de um cliente com terceiros (inclusive familiares sem procuração), não deixar telas e documentos expostos, não usar dados de clientes para fins pessoais.

## Prevenção à lavagem de dinheiro na prática
**Sinais de alerta:**
- Movimentação **incompatível** com a renda ou o patrimônio declarado;
- **Fracionamento** de depósitos ou saques para ficar abaixo de limites de controle;
- **Resistência** em informar a origem dos recursos ou atualizar o cadastro;
- Uso de **contas de terceiros** ou procurações sem justificativa;
- Operações sem fundamento econômico (ex.: aplicar e resgatar em seguida, aceitando perdas).

**O que fazer:** comunicar pelos **canais internos** da instituição (área de compliance/PLD), que avaliará e, se for o caso, comunicará ao **Coaf**. **Nunca avisar o cliente** de que a operação está sendo analisada ou foi comunicada.

## Conflitos de interesse
Ocorrem quando o interesse do profissional ou da instituição pode se sobrepor ao do cliente. Exemplos: remuneração maior para vender determinado produto, recomendar produtos da própria instituição sem avaliar alternativas, operar a carteira só para gerar corretagem (churning). A conduta correta é **identificar, informar o cliente e priorizar o interesse dele**.

## Ética no dia a dia
- **Recusar presentes** ou vantagens que possam comprometer a imparcialidade;
- **Não usar informação privilegiada** (insider trading é crime);
- **Não fazer operações sem autorização** expressa do cliente;
- Não emprestar dinheiro a clientes nem pedir empréstimos a eles;
- Não **garantir** rentabilidade ou prometer resultados.

## Na prova
- Código de Distribuição: **boa-fé, transparência, diligência**, informação **clara e não enganosa** e gestão de **conflitos de interesse**.
- Material com rentabilidade deve avisar que **rentabilidade passada não garante** a futura e, em fundos, que **não há FGC**.
- Atuar com certificação **vencida** em atividade que a exige é infração.
- Sinal de lavagem: comunicar pelos **canais internos**; **nunca avisar o cliente**.
- **LGPD:** finalidade, necessidade, segurança e transparência. Informar a situação do cliente a terceiros viola **sigilo**.
$md$, minutes = 18, updated_at = now() where id = '84339002-4403-4e75-8f60-cf2bd633cd32';
update lessons set content_md = $md$## O que é ESG
ESG é a sigla para **Environmental, Social and Governance** (ambiental, social e governança). São critérios usados para avaliar como uma empresa ou um investimento lida com riscos e oportunidades que vão além dos números financeiros tradicionais.

- **E (Ambiental):** emissões de gases de efeito estufa, uso de água e energia, gestão de resíduos, impacto sobre biodiversidade, riscos climáticos físicos (enchentes, secas) e de transição (mudanças regulatórias e tecnológicas).
- **S (Social):** condições de trabalho, saúde e segurança, diversidade e inclusão, relação com comunidades, direitos humanos na cadeia de fornecedores, proteção de dados e respeito ao consumidor.
- **G (Governança):** composição e independência do conselho, transparência, ética e combate à corrupção, remuneração de executivos, direitos de acionistas minoritários.

**Por que importa para o investidor:** fatores ESG podem afetar o **risco e o retorno** de longo prazo. Uma empresa com má governança tem mais chance de escândalos; uma com alta exposição climática pode perder valor com novas regulações.

## Conceitos relacionados
- **Finanças sustentáveis:** uso do sistema financeiro para apoiar a transição a uma economia de baixo carbono e mais inclusiva.
- **Investimento responsável:** considerar ESG nas decisões de investimento e no exercício de direitos como acionista.
- **Engajamento e stewardship:** o investidor dialoga com as empresas e vota em assembleias para melhorar práticas ESG.
- **Taxonomia sustentável:** sistema de classificação que define quais atividades econômicas podem ser consideradas sustentáveis. O Brasil desenvolve a **Taxonomia Sustentável Brasileira**.

## Estratégias de investimento ESG
| Estratégia | O que faz |
|---|---|
| **Exclusão (filtro negativo)** | Retira setores ou empresas da carteira (ex.: armas, tabaco, carvão) |
| **Filtro positivo / best-in-class** | Escolhe as empresas mais bem avaliadas em ESG dentro de cada setor |
| **Integração ESG** | Considera fatores ESG junto com a análise financeira, para avaliar risco e retorno |
| **Investimento temático** | Concentra em temas ligados à sustentabilidade (energia renovável, água, saneamento) |
| **Investimento de impacto** | Busca **impacto positivo mensurável** junto com retorno financeiro, com metas e relatórios de impacto |

## Produtos com rótulo sustentável
- **Títulos verdes (green bonds):** recursos destinados a projetos ambientais.
- **Títulos sociais (social bonds):** recursos para projetos com benefício social.
- **Títulos sustentáveis:** combinam objetivos ambientais e sociais.
- **Títulos vinculados à sustentabilidade (sustainability-linked):** o emissor assume **metas ESG**; se não cumprir, paga uma taxa maior. Os recursos podem ter uso geral.
- **Títulos soberanos sustentáveis:** o Tesouro Nacional também emite títulos sustentáveis no exterior.

## Fundos sustentáveis x fundos que integram ESG (ANBIMA)
As regras de autorregulação separam duas situações:
- **Fundo de Investimento Sustentável (IS):** tem um **objetivo de investimento sustentável** como finalidade, descrito no regulamento, e precisa seguir requisitos de metodologia, monitoramento e transparência. Pode usar o sufixo **"IS"** no nome.
- **Fundo que integra questões ESG:** usa fatores ESG na **gestão** (por exemplo, para avaliar riscos), mas **não** tem a sustentabilidade como objetivo. **Não pode** usar o sufixo IS e deve deixar isso claro nos documentos.

A CVM também passou a exigir, na Resolução 175, que fundos que se dizem sustentáveis informem **metodologias, indicadores e resultados**, para evitar promessas vagas.

## Greenwashing
Apresentar um produto ou empresa como sustentável **sem que realmente seja**, ou exagerar seus benefícios ambientais e sociais. Variantes: **social washing** (exagerar o impacto social) e **impact washing**.

O profissional deve **conferir o regulamento**, a política de investimento e os relatórios do fundo antes de usar o argumento ESG na venda. Usar "sustentável" como argumento sem lastro nos documentos é informação enganosa.

## Na prova
- **E**, **S** e **G** cobram exemplos: emissões e clima (E), trabalho e comunidades (S), conselho e transparência (G).
- **Exclusão** retira setores; **best-in-class** escolhe os melhores de cada setor; **impacto** exige resultado **mensurável**.
- Só o fundo com **objetivo sustentável** usa o sufixo **IS**; o que apenas **integra ESG** não pode usá-lo.
- **Sustainability-linked:** o emissor se compromete com metas ESG e paga mais se não cumprir.
- **Greenwashing:** rótulo sustentável sem lastro. Antes de vender o argumento, confira os documentos do fundo.
$md$, minutes = 18, updated_at = now() where id = 'fadb2d30-dd4f-4cf7-ab8c-6a8825674328';
update lessons set content_md = $md$## Blockchain
Registro **distribuído** de transações, mantido por vários participantes (nós) ao mesmo tempo, sem uma autoridade central. As transações são agrupadas em **blocos** encadeados por criptografia, o que torna o histórico **praticamente imutável**: alterar um bloco antigo exigiria refazer todos os seguintes e convencer a maioria da rede.

**Mecanismos de consenso:** regras para a rede concordar sobre qual é o registro válido.
- **Prova de trabalho (proof of work):** mineradores competem resolvendo cálculos; usado pelo bitcoin. Consome muita energia.
- **Prova de participação (proof of stake):** validadores são escolhidos conforme a quantidade de moedas que deixam em garantia; usado pelo Ethereum.

## Criptoativos
- **Criptoativo (ativo virtual):** representação digital de valor registrada em blockchain, como o **bitcoin** e o **ether**.
- **Stablecoin:** criptoativo que busca manter paridade com outro ativo, geralmente o **dólar**, por meio de reservas ou algoritmos. Pode perder a paridade em momentos de estresse.
- **Token:** representação digital de um ativo ou direito em blockchain. **Tokenização** é transformar ativos do mundo real (imóveis, recebíveis, títulos) em tokens, o que pode facilitar fracionamento e negociação.
- **NFT (token não fungível):** token único, que representa um item específico (obra digital, ingresso).
- **Carteira (wallet):** guarda as **chaves privadas** que dão acesso aos criptoativos. Pode ser **custodial** (a plataforma guarda) ou **não custodial** (o próprio usuário guarda).
- **Exchange:** plataforma de compra, venda e troca de criptoativos.

## DeFi: finanças descentralizadas
Serviços financeiros executados por **contratos inteligentes (smart contracts)**, programas que rodam no blockchain e executam regras automaticamente, sem um intermediário tradicional.

**Exemplos de serviços:**
- **Exchanges descentralizadas (DEX):** trocas entre criptoativos direto entre usuários, por pools de liquidez.
- **Empréstimos:** o usuário deposita cripto como garantia (colateral) e toma outro ativo emprestado.
- **Rendimentos (yield, staking):** remuneração por emprestar ativos ou participar da validação da rede.

**Diferenças em relação ao sistema tradicional:** acesso aberto, funcionamento 24 horas, transparência das regras no código, mas **sem supervisão**, sem proteção ao consumidor e sem a quem recorrer se algo der errado.

## Drex
O **Drex** é o projeto do **Banco Central** para levar o real e ativos tokenizados a uma infraestrutura digital dentro do sistema financeiro regulado. Não é um criptoativo especulativo: representa o próprio real, sob supervisão do BCB. O cronograma e o desenho técnico vêm sendo ajustados pelo BCB, então confira o estágio atual no site do Banco Central.

## Riscos
- **Volatilidade** muito alta de preço;
- **Risco de contrato inteligente:** falhas no código podem ser exploradas por hackers;
- **Golpes e fraudes:** pirâmides, projetos falsos, phishing;
- **Perda das chaves privadas:** sem elas, o acesso aos ativos é perdido para sempre;
- **Risco da plataforma:** quebra ou bloqueio da exchange;
- **Ausência de garantias:** **não há FGC** nem ressarcimento de perdas de mercado.

## No Brasil
- O **Marco Legal dos Criptoativos (Lei 14.478/2022)** definiu ativo virtual e atribuiu ao **Banco Central** a regulação e a supervisão das **prestadoras de serviços de ativos virtuais** (exchanges, custodiantes). O BCB publicou as regras de autorização e funcionamento dessas empresas em 2025.
- Criptoativos que se enquadrem como **valores mobiliários** (por exemplo, tokens que dão direito a participação em resultados) ficam sob a **CVM**.
- Investir por **ETFs de criptoativos** listados na B3 ou **fundos regulados** é uma forma de ter exposição com estrutura supervisionada, custódia profissional e tributação conhecida.
- Ganhos com venda de criptoativos são tributados conforme as regras da Receita Federal, e as operações precisam ser declaradas.

## Na prova
- **Blockchain:** registro distribuído e praticamente imutável, sem autoridade central.
- **DeFi** usa **contratos inteligentes** no lugar de intermediários; não tem supervisão nem proteção ao consumidor.
- **Stablecoin** busca paridade com outro ativo, mas **pode perder** essa paridade.
- Criptoativos **não têm FGC**. Perder a chave privada significa perder o acesso.
- **Lei 14.478/2022:** BCB regula as prestadoras de serviços de ativos virtuais; tokens que são valores mobiliários ficam com a **CVM**. ETFs e fundos são a via regulada de exposição.
$md$, minutes = 16, updated_at = now() where id = 'fb247355-2c25-4026-b9f9-36e47dc6139d';
update lessons set content_md = $md$## Open Finance
Sistema de **compartilhamento padronizado** de dados e serviços entre instituições financeiras e de pagamento, **sempre com o consentimento do cliente**. É regulado pelo **Banco Central** e pelo **CMN**. Começou como Open Banking (dados bancários) e foi ampliado para investimentos, seguros, previdência e câmbio.

**Princípio central:** os dados pertencem ao **cliente**, não à instituição. É ele quem decide compartilhar.

### Como funciona o consentimento
1. O cliente está no aplicativo da instituição **receptora** (a que quer os dados) e pede para trazer suas informações.
2. É redirecionado para a instituição **transmissora** (onde estão os dados), onde se autentica.
3. Confirma **quais dados**, **por qual finalidade** e **por quanto tempo** (até 12 meses, ou prazo indeterminado em algumas situações, sempre renovável).
4. Pode **revogar** o consentimento a qualquer momento, em qualquer das duas instituições.

O compartilhamento é **gratuito** para o cliente, e as instituições participantes seguem padrões técnicos e de segurança definidos na estrutura de governança do Open Finance.

### O que pode ser compartilhado
- **Dados cadastrais:** nome, endereço, renda.
- **Dados transacionais:** contas, cartões, operações de crédito, investimentos, câmbio.
- **Serviços:** **iniciação de pagamento** (fazer um Pix a partir de outro aplicativo, sem abrir o banco) e encaminhamento de propostas de crédito.

### Benefícios para o cliente
- **Ofertas de crédito mais justas**, porque a instituição conhece melhor o histórico.
- **Comparação** de produtos e tarifas entre instituições.
- **Visão consolidada** das finanças em um só lugar.
- **Portabilidade** facilitada de salário, crédito e investimentos.
- Mais **concorrência**, o que tende a reduzir custos.

## Open Investment
Parte do Open Finance voltada aos **investimentos**: renda fixa bancária, títulos públicos, fundos, renda variável e outros. Permite que o cliente compartilhe as posições que tem em diferentes instituições, facilitando:
- A **consolidação da carteira** e a análise de diversificação;
- Recomendações mais adequadas, com visão completa do patrimônio;
- A comparação de produtos e custos.

Para o profissional CPA, isso significa poder fazer um **suitability mais completo**, desde que o cliente consinta.

## Open Insurance
Equivalente para **seguros, previdência aberta e capitalização**, regulado pelo **CNSP** e supervisionado pela **Susep**. Permite compartilhar dados de apólices e planos e contratar produtos por meio de novos intermediários, aumentando a competição no setor.

## Segurança e cuidados
- Só instituições **autorizadas** e cadastradas no diretório participam.
- O cliente nunca informa a senha do banco a terceiros: a autenticação acontece **no ambiente da instituição transmissora**.
- Golpistas podem usar o nome "Open Finance" em mensagens falsas; o compartilhamento legítimo nunca começa por um link recebido de desconhecidos.

## Na prova
- A palavra-chave é **consentimento**: sem ele, nenhum dado é compartilhado. O cliente pode **revogar** a qualquer momento.
- **Open Finance** é regulado pelo **BCB**; **Open Insurance**, pela **Susep**/CNSP.
- O cliente escolhe **quais dados, com quem, para qual finalidade e por quanto tempo**.
- **Iniciação de pagamento** permite pagar por Pix a partir de outro aplicativo.
- **Open Investment** ajuda a consolidar a carteira e melhora a qualidade do suitability.
$md$, minutes = 14, updated_at = now() where id = '6ed0b959-516a-4882-8c75-249cffea9d8d';
update lessons set content_md = $md$## Inteligência artificial no mercado financeiro
**Usos comuns:**
- **Análise de crédito:** modelos que estimam a probabilidade de inadimplência com mais variáveis.
- **Prevenção a fraudes e lavagem de dinheiro:** detecção de padrões atípicos em tempo real.
- **Atendimento:** chatbots e assistentes virtuais.
- **Robo-advisors:** plataformas que montam e rebalanceiam carteiras de forma automatizada, a partir do perfil do cliente.
- **Personalização de ofertas** e análise de grandes volumes de dados de mercado.
- **IA generativa:** produção de textos, resumos de relatórios, apoio ao trabalho do profissional.

**Riscos e cuidados:**
- **Vieses:** dados históricos enviesados podem gerar decisões **discriminatórias** (por gênero, idade, região).
- **Explicabilidade:** o cliente tem direito de entender os critérios de decisões automatizadas que o afetam. A **LGPD** garante o direito de pedir **revisão** de decisões tomadas exclusivamente por meios automatizados.
- **Proteção de dados:** modelos usam dados pessoais, que devem ser tratados conforme a LGPD.
- **Alucinações** e erros de IA generativa: respostas que parecem corretas, mas não são.
- **Supervisão humana:** a responsabilidade pela recomendação e pelo cumprimento do **suitability** continua sendo da **instituição**, mesmo quando a recomendação vem de um algoritmo.

## Fintechs
Empresas que usam tecnologia intensivamente para oferecer serviços financeiros com mais agilidade e menor custo. Modalidades com autorização do **Banco Central**:
- **SCD (Sociedade de Crédito Direto):** concede empréstimos e financiamentos **com recursos próprios**, por plataforma eletrônica. Não capta recursos do público por depósito.
- **SEP (Sociedade de Empréstimo entre Pessoas):** plataforma **peer-to-peer** que conecta quem quer emprestar a quem quer tomar. A SEP é intermediária e não pode assumir o risco das operações.
- **Instituições de pagamento:** emitem moeda eletrônica (contas de pagamento pré-pagas), instrumentos pós-pagos (cartão de crédito), fazem credenciamento (maquininhas) e iniciação de pagamento.

**Outras frentes de inovação:**
- **Bancos digitais:** bancos autorizados que operam principalmente por aplicativo.
- **Banking as a Service (BaaS):** empresas não financeiras oferecem serviços financeiros usando a licença e a estrutura de uma instituição autorizada.
- **Sandbox regulatório:** ambiente em que BCB, CVM e Susep autorizam testes de modelos inovadores, com regras temporárias e supervisão próxima.
- **Crowdfunding de investimento:** captação de pequenas empresas por plataformas autorizadas pela **CVM** (Resolução CVM 88).

## Meios de pagamento
- **Pix:** pagamento instantâneo do BCB, 24 horas por dia, 7 dias por semana. Gratuito para pessoa física na maioria das transações. Funcionalidades:
  - **Pix Cobrança:** QR Code com vencimento, juros e multa, como um boleto.
  - **Pix Saque e Pix Troco:** saque em estabelecimentos.
  - **Pix Agendado** e **Pix Automático:** pagamentos recorrentes autorizados uma única vez, para contas como academia e assinaturas.
  - **Pix por aproximação:** pagamento encostando o celular, via carteira digital.
  - **MED:** mecanismo para devolução em casos de fraude ou falha.
- **Arranjos de pagamento:** conjuntos de regras que viabilizam um tipo de pagamento (bandeiras de cartão, o próprio Pix). O **instituidor** define as regras; o BCB supervisiona os arranjos relevantes.
- **Carteiras digitais (wallets)** e **pagamento por aproximação (NFC)**.
- **Credenciadoras e subcredenciadoras:** viabilizam que o lojista aceite cartões.

## Inovação, inclusão e riscos
A tecnologia aumenta a **concorrência** e a **inclusão financeira**, levando serviços a quem antes não era atendido. Ao mesmo tempo, cresce a sofisticação dos **golpes** (engenharia social, falsa central, falso parente). Orientar o cliente sobre segurança e checar se uma empresa é **autorizada** pelo regulador faz parte do trabalho.

## Na prova
- Com IA, a responsabilidade pela recomendação e pelo **suitability** continua sendo da **instituição**.
- **Vieses** e falta de **explicabilidade** são os principais riscos; a LGPD garante revisão de decisões automatizadas.
- **SCD** empresta com **recursos próprios**; **SEP** conecta pessoas (**peer-to-peer**) sem assumir o risco.
- **Pix Automático** permite pagamentos recorrentes com uma única autorização; **MED** trata devoluções por fraude.
- **Sandbox regulatório** permite testar inovações com regras temporárias sob supervisão de BCB, CVM e Susep.
$md$, minutes = 16, updated_at = now() where id = 'a285412a-3b49-4ae1-900c-6d9ef1e1c2aa';