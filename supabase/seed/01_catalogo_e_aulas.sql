-- minhaCPA — catálogo e aulas da CPA
-- Estrutura de módulos e pesos: Programa Detalhado CPA (ANBIMA, vigência 01/01/2026).
-- Textos das aulas: autorais, organizados pelos tópicos oficiais. Revise sempre com o
-- Programa Detalhado vigente na Central de Documentos do ANBIMA Edu.

insert into public.certifications (slug, name, tagline, description, exam_questions, exam_minutes, pass_pct, status, sort) values
('cpa', 'CPA', 'Certificado Profissional ANBIMA',
 'Porta de entrada da trilha de distribuição. Cobra a aplicação do conteúdo em situações reais de atendimento: casos, múltipla escolha e árvores de diálogo.',
 50, 150, 70, 'disponivel', 1),
('c-pro-r', 'C-Pro R', 'Certificado Profissional ANBIMA de Relacionamento',
 'Para quem atende investidores com mais profundidade: indicação de investimentos, análise do cliente e monitoramento de carteira. Exige a CPA.',
 45, 150, 71.11, 'em_breve', 2),
('c-pro-i', 'C-Pro I', 'Certificado Profissional ANBIMA de Investimento',
 'Trilha técnica, para profissionais com perfil analítico na recomendação de investimentos. Exige a CPA.',
 null, null, null, 'em_breve', 3);

-- Módulos ----------------------------------------------------------------------------
insert into public.modules (certification_id, number, title, weight_pct, summary)
select c.id, v.number, v.title, v.weight, v.summary
from public.certifications c,
(values
  (1, 'Estrutura e dinâmica do Sistema Financeiro Nacional', 20, 'Quem regula, quem executa, como a política econômica mexe nos juros e como o dinheiro circula no mercado.'),
  (2, 'Produtos do mercado financeiro', 40, 'Investimentos, previdência, crédito, serviços bancários e seguros: o módulo de maior peso da prova.'),
  (3, 'Relacionamento com o cliente', 30, 'Finanças pessoais, orientação, perfil do investidor e as regras de conduta de quem atende.'),
  (4, 'Inovação e desenvolvimento de mercado', 10, 'ESG, DeFi, Open Finance, inteligência artificial, fintechs e meios de pagamento.')
) as v(number, title, weight, summary)
where c.slug = 'cpa';

insert into public.modules (certification_id, number, title, weight_pct, summary)
select c.id, v.number, v.title, v.weight, v.summary
from public.certifications c,
(values
  (1, 'Indicação de investimentos', 40, 'Asset allocation, renda variável, COE, investimentos coletivos e no exterior, previdência e criptoativos.'),
  (2, 'Prospecção e relacionamento com a pessoa investidora', 20, 'Finanças comportamentais, habilidades comerciais e regras de distribuição.'),
  (3, 'Análise de informações do cliente', 20, 'Capacidade de poupança, liquidez, endividamento e perfil do investidor.'),
  (4, 'Análise de portfólio e monitoramento da carteira', 20, 'Rebalanceamento, tributação, risco e retorno, diversificação.')
) as v(number, title, weight, summary)
where c.slug = 'c-pro-r';

-- Helper temporário para inserir aulas ---------------------------------------------
create or replace function pg_temp.aula(p_module int, p_sort int, p_code text, p_title text, p_minutes int, p_md text)
returns void language sql as $$
  insert into public.lessons (module_id, sort, code, title, minutes, content_md)
  select m.id, p_sort, p_code, p_title, p_minutes, p_md
    from public.modules m join public.certifications c on c.id = m.certification_id
   where c.slug = 'cpa' and m.number = p_module;
$$;

-- =====================================================================================
-- MÓDULO 1 — Estrutura e dinâmica do SFN (20%)
-- =====================================================================================
select pg_temp.aula(1, 1, '1.1', 'Sistema Financeiro Nacional: quem manda em quê', 15, $md$
O Sistema Financeiro Nacional (SFN) é o conjunto de órgãos e instituições que fazem o dinheiro circular entre quem poupa e quem precisa de recursos. Pense nele em três camadas.

## 1. Órgãos normativos: escrevem as regras
- **CMN (Conselho Monetário Nacional):** órgão máximo do SFN. Formado pelo ministro da Fazenda (presidente), pelo ministro do Planejamento e pelo presidente do Banco Central. Define a meta de inflação e as diretrizes de moeda e crédito.
- **CNSP:** regras de seguros privados, capitalização e previdência aberta.
- **CNPC:** regras da previdência complementar fechada (fundos de pensão).

## 2. Supervisores: fiscalizam
| Supervisor | O que acompanha |
|---|---|
| **Banco Central (BCB)** | Bancos, cooperativas, financeiras, instituições de pagamento. Executa a política monetária. |
| **CVM** | Mercado de valores mobiliários: ações, debêntures, fundos, corretoras na distribuição. |
| **Susep** | Seguradoras, previdência aberta (PGBL/VGBL), capitalização. |
| **Previc** | Entidades fechadas de previdência complementar. |

## 3. Operadores: atendem o público
Bancos comerciais e múltiplos, cooperativas de crédito, corretoras e distribuidoras, bolsa (B3), seguradoras, instituições de pagamento.

> **Na prova:** a cobrança costuma vir como situação. Se um cliente reclama de um fundo, quem regula o produto é a CVM; se reclama de um seguro de vida, é a Susep.

## E a ANBIMA?
A ANBIMA é uma **entidade de autorregulação**: as instituições aderem voluntariamente aos seus códigos (como o de Distribuição de Produtos de Investimento). Ela não substitui a CVM nem o BCB.
$md$);

select pg_temp.aula(1, 2, '1.2', 'Política econômica: juros, inflação e câmbio', 18, $md$
Política econômica é o conjunto de ações do governo para manter a economia estável. Para a CPA, quatro frentes importam.

## Política monetária
Controla a quantidade de moeda e o custo do dinheiro. Quem executa é o **Banco Central**.
- **Copom** define a meta da **taxa Selic** em reuniões a cada 45 dias (8 por ano).
- **Selic sobe** → crédito fica mais caro, consumo esfria, inflação tende a cair. Renda fixa pós-fixada passa a render mais.
- **Selic cai** → estímulo ao consumo e ao crédito; prefixados já comprados se valorizam.

Instrumentos: **open market** (compra e venda de títulos públicos), **depósito compulsório** e **redesconto**.

## Sistema de metas de inflação
O CMN fixa a meta, medida pelo **IPCA**. Desde 2025 a meta é **contínua**: 3% ao ano com tolerância de 1,5 ponto. O descumprimento ocorre quando a inflação acumulada em 12 meses fica fora do intervalo por seis meses seguidos.

## Política fiscal
Receitas (tributos) e gastos do governo. Gastar mais do que arrecada exige emitir dívida, o que pressiona os juros.

## Política cambial
O Brasil adota **câmbio flutuante**: o preço do dólar é definido pelo mercado, e o BCB pode intervir para reduzir volatilidade.

## Indicadores que caem
- **PIB:** soma dos bens e serviços finais produzidos.
- **IPCA:** inflação oficial. **IGP-M:** usado em aluguéis.
- **CDI:** taxa dos empréstimos entre bancos, referência para a renda fixa privada.
- **Taxa real:** (1 + nominal) ÷ (1 + inflação) − 1. Nunca é a simples subtração.
$md$);

select pg_temp.aula(1, 3, '1.3', 'Operações do mercado financeiro', 14, $md$
## Mercado primário e secundário
- **Primário:** o título ou ação é vendido pela primeira vez; o dinheiro vai para o **emissor** (ex.: um IPO).
- **Secundário:** investidores negociam entre si; o emissor não recebe nada. Dá **liquidez** aos ativos.

## Ofertas públicas
Distribuição de valores mobiliários ao público, registrada na CVM. Pode ser **primária** (novos papéis, capta recursos) ou **secundária** (um acionista vende o que já tem).

## Mercados por tipo de negociação
- **Bolsa:** ambiente organizado, com regras de pregão e contraparte central.
- **Balcão organizado:** fora do pregão, mas com registro e supervisão.
- **Balcão não organizado:** negociação direta entre as partes.

## Liquidação e custódia
- **Custódia** é a guarda dos ativos em nome do investidor.
- Ações à vista liquidam em **D+2**.
- O **Selic** (sistema) registra e custodia títulos públicos federais; a **B3** registra e custodia ativos privados e ações.

> **Dica de prova:** quando o cliente compra ações "na bolsa" de outro investidor, a empresa não capta nada. Isso é mercado secundário.
$md$);

select pg_temp.aula(1, 4, '1.4', 'Regulação e infraestrutura de mercado', 12, $md$
## Infraestrutura
- **B3:** bolsa, balcão, câmara de compensação e central depositária.
- **Selic:** sistema do BCB para títulos públicos federais.
- **SPB (Sistema de Pagamentos Brasileiro):** conjunto de sistemas que transferem recursos e liquidam operações, como TED e **Pix**.

## Proteções ao investidor
- **FGC (Fundo Garantidor de Créditos):** cobre até **R$ 250 mil por CPF por instituição** (ou conglomerado), com teto de **R$ 1 milhão a cada 4 anos** por CPF.
  - **Cobertos:** poupança, conta corrente, CDB, RDB, LCI, LCA, LC, LH, LIG.
  - **Não cobertos:** fundos de investimento, debêntures, CRI, CRA, ações, títulos públicos, previdência.
- **MRP (Mecanismo de Ressarcimento de Prejuízos) da B3:** ressarce prejuízos causados por falhas de participantes (corretoras), não perdas de mercado.

## Prevenção à lavagem de dinheiro
A Lei 9.613/1998 define o crime e cria o **Coaf**. As etapas clássicas são **colocação**, **ocultação** e **integração**. Instituições devem conhecer o cliente, monitorar operações atípicas e **comunicar ao Coaf sem avisar o cliente**.

> **Pegadinha:** o FGC não cobre o Tesouro Direto porque o risco ali é o do governo federal, não de uma instituição financeira.
$md$);

-- =====================================================================================
-- MÓDULO 2 — Produtos do mercado financeiro (40%)
-- =====================================================================================
select pg_temp.aula(2, 1, '2.1', 'Renda fixa: como os títulos remuneram', 20, $md$
Renda fixa é um empréstimo: o investidor empresta dinheiro e recebe juros conforme regras definidas na compra.

## Formas de remuneração
| Tipo | Como rende | Bom quando |
|---|---|---|
| **Pós-fixado** | % do CDI ou Selic | Juros tendem a subir; serve para reserva |
| **Prefixado** | Taxa conhecida na compra | Juros tendem a cair |
| **Híbrido** | Inflação (IPCA) + taxa | Proteção do poder de compra no longo prazo |

## Títulos públicos (Tesouro Direto)
- **Tesouro Selic (LFT):** pós-fixado, baixa oscilação. Indicado para reserva de emergência.
- **Tesouro Prefixado (LTN):** paga tudo no vencimento. Com juros semestrais: **NTN-F**.
- **Tesouro IPCA+ (NTN-B Principal):** IPCA + taxa no vencimento. Com juros semestrais: **NTN-B**.

## Títulos privados bancários
- **CDB/RDB:** captação de bancos. Garantia do FGC.
- **LCI/LCA:** lastro imobiliário/agronegócio. **Isentas de IR para pessoa física** e garantidas pelo FGC. Têm prazo mínimo (carência) definido pelo CMN.
- **Poupança:** isenta de IR, liquidez diária, rendimento no aniversário. Quando a Selic está acima de 8,5% ao ano, rende 0,5% ao mês + TR; caso contrário, 70% da Selic + TR.

## Títulos privados corporativos
- **Debêntures:** dívida de empresas. Sem FGC. As **incentivadas** (infraestrutura) são isentas de IR para pessoa física.
- **CRI/CRA:** securitização de recebíveis imobiliários e do agronegócio. Isentos para PF, sem FGC.

## Marcação a mercado
O preço de um título muda todo dia conforme os juros. Se os juros **sobem**, títulos prefixados e IPCA+ **perdem valor** antes do vencimento. Quem leva até o vencimento recebe a taxa contratada.
$md$);

select pg_temp.aula(2, 2, '2.1', 'Tributação dos investimentos', 16, $md$
## Imposto de Renda na renda fixa: tabela regressiva
| Prazo da aplicação | Alíquota sobre o rendimento |
|---|---|
| Até 180 dias | 22,5% |
| 181 a 360 dias | 20% |
| 361 a 720 dias | 17,5% |
| Acima de 720 dias | 15% |

O imposto é **retido na fonte** pela instituição no resgate ou vencimento.

## IOF
Incide sobre resgates em **menos de 30 dias**, com alíquota regressiva que começa em 96% do rendimento e zera no 30º dia.

## Isentos para pessoa física
Poupança, LCI, LCA, CRI, CRA e debêntures incentivadas.

## Fundos de investimento
- **Come-cotas:** antecipação semestral do IR em **maio e novembro**, na menor alíquota do tipo de fundo (15% longo prazo, 20% curto prazo). O ajuste final acontece no resgate.
- **Fundos de ações:** 15% apenas no resgate, sem come-cotas.

## Ações
- Ganho de capital: **15%** em operações comuns e **20% em day trade**.
- Vendas de ações no mercado à vista de até **R$ 20 mil no mês** são isentas (não vale para day trade).
- Dividendos: desde 2026, há retenção de 10% sobre o que passar de R$ 50 mil por mês pagos pela mesma empresa à mesma pessoa física.

> **Na prova:** sempre identifique primeiro o **produto**, depois o **prazo**. A alíquota sai dessas duas informações.
$md$);

select pg_temp.aula(2, 3, '2.1', 'Fundos de investimento e renda variável', 18, $md$
## Fundos de investimento
Um fundo é uma comunhão de recursos: vários investidores compram **cotas** e um gestor profissional decide onde aplicar.

**Quem faz o quê**
- **Administrador fiduciário:** responsável legal e pelo funcionamento do fundo.
- **Gestor:** escolhe os ativos da carteira.
- **Custodiante:** guarda os ativos.
- **Distribuidor:** oferece o fundo ao cliente (é aqui que você atua).

Desde a **Resolução CVM 175**, um fundo pode ter **classes** e **subclasses** de cotas, e o regulamento pode limitar a responsabilidade do cotista ao valor investido.

**Classificação CVM:** renda fixa, ações, cambial e multimercado. Também existem FII (imobiliários), Fiagro e FIDC.

**Taxas**
- **Administração:** percentual anual sobre o patrimônio, cobrada mesmo se o fundo perder.
- **Performance:** só sobre o que superar o benchmark.

**Abertos x fechados:** no aberto, o cotista resgata conforme as regras; no fechado, só sai vendendo a cota no mercado secundário ou no fim do prazo.

## Renda variável
- **Ações ordinárias (ON):** dão direito a voto. **Preferenciais (PN):** prioridade em dividendos.
- **Proventos:** dividendos, juros sobre capital próprio (JCP), bonificações.
- **ETFs:** fundos de índice negociados em bolsa.
- **BDRs:** recibos de ações estrangeiras negociados na B3.

> Renda variável não tem garantia de retorno nem cobertura do FGC. O risco é do investidor.
$md$);

select pg_temp.aula(2, 4, '2.2', 'Previdência complementar: PGBL e VGBL', 16, $md$
## Para que serve
Acumular recursos de longo prazo para complementar a aposentadoria. É regulada pela **Susep** (previdência aberta).

## PGBL x VGBL
| | **PGBL** | **VGBL** |
|---|---|---|
| Para quem | Declaração **completa** do IR | Declaração simplificada ou isento, ou quem já usou o limite do PGBL |
| Benefício fiscal | Deduz até **12% da renda bruta tributável** (exige contribuir para o regime oficial) | Nenhum na contribuição |
| IR no resgate | Sobre o **valor total** (aportes + rendimentos) | Só sobre os **rendimentos** |

## Regimes de tributação
- **Progressivo compensável:** tabela do IR da pessoa física; no resgate retém 15% na fonte e ajusta na declaração.
- **Regressivo:** começa em **35%** e cai 5 pontos a cada 2 anos até **10%** após 10 anos. Bom para quem vai ficar muito tempo.

A escolha do regime pode ser feita até o primeiro resgate ou recebimento de benefício.

## Fases
- **Acumulação (diferimento):** período de contribuições.
- **Concessão (benefício):** renda ou resgate.

## Vantagens que a prova cobra
- **Portabilidade** entre planos sem pagar IR.
- **Sem come-cotas** nos fundos de previdência.
- Na sucessão, os valores vão aos **beneficiários indicados**, em geral sem inventário.
$md$);

select pg_temp.aula(2, 5, '2.3', 'Produtos de financiamento e crédito', 14, $md$
## Conceitos-chave
- **CET (Custo Efetivo Total):** soma juros, tarifas, tributos e seguros. É o número certo para comparar ofertas, não só a taxa de juros.
- **Garantia:** reduz o risco do credor e, em geral, o juro. Exemplos: imóvel (alienação fiduciária), veículo, salário (consignado).

## Modalidades, da mais cara para a mais barata (em geral)
1. **Rotativo do cartão** e **cheque especial:** emergência, nunca solução.
2. **Crédito pessoal sem garantia.**
3. **Consignado:** desconto em folha, juros menores.
4. **Financiamento de veículo** e **crédito com garantia de imóvel**.
5. **Financiamento imobiliário** (SFH e outros): prazos longos, juros mais baixos.

## Sistemas de amortização
- **SAC:** amortização constante; parcelas **decrescentes**, começa mais alta, paga menos juros no total.
- **Price:** parcelas **fixas**; no início, a maior parte é juros.

## Postura na orientação
Antes de oferecer investimento, verifique se o cliente tem dívidas caras. Quitar um rotativo de cartão costuma "render" mais que qualquer aplicação.
$md$);

select pg_temp.aula(2, 6, '2.4', 'Serviços bancários', 10, $md$
## Contas
- **Conta de depósito à vista (corrente):** movimentação livre.
- **Conta de pagamento:** oferecida por instituições de pagamento; não pode ser usada para conceder crédito como um banco.
- **Conta-salário:** só recebe salário e transfere sem custo para outra conta do titular.

## Serviços essenciais
Os bancos devem oferecer um pacote de **serviços essenciais gratuitos** (como cartão de débito, um número mínimo de saques e transferências por mês). Cobranças além disso devem constar na tabela de tarifas.

## Meios de pagamento
- **Pix:** instantâneo, 24/7, gerido pelo BCB.
- **TED:** transferência no mesmo dia, em horário bancário.
- **Boleto**, **débito automático**, **cartões** de débito, crédito e pré-pago.

## Canais e segurança
Oriente o cliente sobre golpes: banco nunca pede senha, token ou transferência para "conta segura". Use os canais oficiais de atendimento, SAC e ouvidoria.
$md$);

select pg_temp.aula(2, 7, '2.5', 'Seguros de vida e patrimoniais', 12, $md$
## Vocabulário
- **Prêmio:** o que o segurado paga.
- **Sinistro:** o evento coberto que aconteceu.
- **Indenização:** o que a seguradora paga.
- **Franquia:** parte do prejuízo que fica com o segurado (comum no seguro de automóvel).
- **Carência:** período inicial sem cobertura para alguns eventos.

## Seguro de vida
Protege a renda da família em caso de morte ou invalidez. A indenização vai aos **beneficiários**, **não entra em inventário** e não é considerada herança.

## Seguros patrimoniais
Residencial, automóvel, empresarial. Protegem bens contra roubo, incêndio, danos.

## Capitalização
Não é investimento nem seguro: é guardar dinheiro concorrendo a sorteios. Pode devolver menos do que foi pago se resgatada antes do prazo.

> **Na prova:** se o cliente quer **proteger a família**, o caminho é seguro de vida; se quer **acumular para a aposentadoria**, previdência. Uma necessidade, um produto.
$md$);

-- =====================================================================================
-- MÓDULO 3 — Relacionamento com o cliente (30%)
-- =====================================================================================
select pg_temp.aula(3, 1, '3.1', 'Finanças pessoais', 14, $md$
## Orçamento
Organize renda e despesas (fixas e variáveis). A regra é simples: **gastar menos do que ganha** e dar destino ao que sobra.

## Juros compostos
Rendimento sobre rendimento. O tempo é o maior aliado: começar cedo vale mais do que aportar muito tarde.

## Inflação e ganho real
Se uma aplicação rende 10% e a inflação é 5%, o ganho real é (1,10 ÷ 1,05) − 1 ≈ **4,76%**, e não 5%.

## Reserva de emergência
- Equivalente a **3 a 6 meses de despesas** (mais para autônomos ou quem tem renda instável).
- Prioridades: **liquidez diária** e **baixo risco**. Exemplos: Tesouro Selic, CDB de liquidez diária de banco sólido, fundo DI de taxa baixa.
- Vem **antes** de qualquer investimento de risco.

## Ordem de prioridades financeiras
1. Quitar dívidas caras.
2. Montar a reserva de emergência.
3. Proteger (seguros) e planejar objetivos de longo prazo.
4. Diversificar conforme o perfil.
$md$);

select pg_temp.aula(3, 2, '3.2', 'Orientações financeiras para o cliente', 12, $md$
A nova prova da ANBIMA mede **como você age no atendimento**, não só o que você sabe.

## Um bom atendimento segue um roteiro
1. **Escutar:** objetivos, prazos, renda, dívidas, dependentes.
2. **Diagnosticar:** a necessidade é liquidez, proteção, acumulação ou crédito?
3. **Recomendar:** produto adequado ao perfil e ao objetivo, explicando riscos e custos.
4. **Registrar e acompanhar.**

## Atitudes que a prova premia
- Perguntar antes de oferecer.
- Explicar riscos em linguagem simples.
- Dizer "não" a um produto inadequado, mesmo se o cliente insistir.
- Lembrar de liquidez e prazo do objetivo.

## Atitudes que a prova pune
- Prometer rentabilidade.
- Usar rentabilidade passada como garantia.
- Empurrar o produto da meta comercial.
- Omitir taxas ou carência.

## Árvore de diálogo
Nas questões em formato de diálogo, cada fala leva a uma consequência. Escolha a resposta que **acolhe**, **pergunta** e **esclarece**.
$md$);

select pg_temp.aula(3, 3, '3.3', 'Classificação das pessoas investidoras (suitability)', 16, $md$
## Suitability (Resolução CVM 30)
Antes de recomendar um produto, a instituição deve verificar se ele é **adequado** ao cliente considerando:
- **Objetivos** (prazo, finalidade, tolerância a risco);
- **Situação financeira** (renda, patrimônio, necessidade de liquidez);
- **Conhecimento** e experiência com investimentos.

O perfil (conservador, moderado, arrojado ou equivalente) deve ser **atualizado em intervalos de no máximo 24 meses**.

## Se o cliente quiser algo fora do perfil
A instituição deve **alertar** sobre a inadequação e obter uma **declaração expressa** do cliente de que está ciente antes de executar a ordem. Se o perfil estiver desatualizado ou não existir, vale o mesmo alerta.

## Dispensas de suitability
Investidores **qualificados** (com algumas exceções), **profissionais**, pessoas jurídicas de direito público, e clientes que tenham carteira administrada por gestor autorizado.

## Categorias de investidor
| Categoria | Critério principal |
|---|---|
| **Profissional** | Mais de **R$ 10 milhões** em aplicações financeiras, com declaração por escrito |
| **Qualificado** | Mais de **R$ 1 milhão** em aplicações financeiras, com declaração; ou profissionais certificados aprovados pela CVM |
| **Varejo** | Os demais |
$md$);

select pg_temp.aula(3, 4, '3.4', 'Regras e condutas da atuação profissional', 15, $md$
## Código ANBIMA de Distribuição de Produtos de Investimento
Estabelece princípios para quem distribui investimentos:
- Agir com **boa-fé, transparência e diligência**;
- Evitar práticas que induzam o investidor a erro;
- Divulgar informações **claras, objetivas e não enganosas**;
- Identificar e mitigar **conflitos de interesse**.

## Certificação continuada
Profissionais certificados devem manter a certificação **atualizada** conforme as regras da ANBIMA. Atuar com certificação vencida em atividade que a exige é infração.

## Sigilo e LGPD
- **Sigilo bancário** (Lei Complementar 105/2001): dados de operações do cliente não podem ser divulgados.
- **LGPD:** dados pessoais só para finalidade legítima, com segurança e transparência.

## Prevenção à lavagem de dinheiro na prática
Desconfie de: incompatibilidade entre renda e movimentação, fracionamento de depósitos para fugir de controles, resistência a informar origem de recursos. **Comunique** pelos canais internos; **nunca avise o cliente**.

## Ética no dia a dia
Recusar presentes que comprometam a imparcialidade, não usar informação privilegiada, não fazer operações sem autorização do cliente.
$md$);

-- =====================================================================================
-- MÓDULO 4 — Inovação e desenvolvimento de mercado (10%)
-- =====================================================================================
select pg_temp.aula(4, 1, '4.1–4.3', 'ESG e investimentos sustentáveis', 14, $md$
## O que é ESG
- **E (Ambiental):** emissões, uso de recursos, impacto climático.
- **S (Social):** relações de trabalho, comunidades, diversidade, clientes.
- **G (Governança):** conselho, transparência, ética, direitos dos acionistas.

## Estratégias de investimento ESG
- **Exclusão (filtro negativo):** retirar setores ou empresas (ex.: armas, tabaco).
- **Integração ESG:** considerar fatores ESG na análise de risco e retorno.
- **Best-in-class:** escolher as empresas mais bem avaliadas de cada setor.
- **Investimento de impacto:** buscar impacto positivo mensurável junto com retorno.

## Fundos sustentáveis x fundos que integram ESG
Pelas regras da ANBIMA:
- **Fundo de Investimento Sustentável (IS):** tem objetivo sustentável como finalidade e leva **"IS"** no nome.
- **Fundo que integra questões ESG:** usa ESG na gestão, mas **não** tem objetivo sustentável como finalidade; não pode usar o sufixo IS.

## Greenwashing
Apresentar um produto como sustentável sem que ele realmente seja. O profissional deve conferir o regulamento e os documentos do fundo antes de vender esse argumento.
$md$);

select pg_temp.aula(4, 2, '4.4', 'Finanças descentralizadas (DeFi) e criptoativos', 12, $md$
## Blockchain
Registro distribuído e imutável de transações, mantido por vários participantes sem uma autoridade central.

## DeFi
Serviços financeiros (empréstimos, trocas, rendimentos) executados por **contratos inteligentes** (smart contracts) em blockchain, sem intermediário tradicional.

## Termos que podem aparecer
- **Criptoativo:** ativo digital registrado em blockchain (ex.: bitcoin).
- **Stablecoin:** cripto que busca paridade com outro ativo, como o dólar.
- **Token:** representação digital de um ativo ou direito.
- **Exchange:** plataforma de negociação de criptoativos.

## Riscos
Alta volatilidade, risco de contrato inteligente (bugs), golpes, perda de chaves privadas e ausência de garantias como o FGC.

## No Brasil
O Marco Legal dos Criptoativos (Lei 14.478/2022) atribuiu ao Banco Central a regulação das prestadoras de serviços de ativos virtuais. Investir via **ETFs e fundos regulados** é uma forma de exposição com estrutura supervisionada.
$md$);

select pg_temp.aula(4, 3, '4.5', 'Open Finance, Open Investment e Open Insurance', 10, $md$
## Open Finance
Compartilhamento padronizado de dados e serviços financeiros entre instituições, **com consentimento do cliente**. Regulado pelo **Banco Central**.

**O cliente decide:** quais dados, com quem e por quanto tempo. Pode **revogar** o consentimento a qualquer momento.

**Benefícios:** ofertas de crédito mais justas, comparação de produtos, visão consolidada das finanças, iniciação de pagamentos (Pix por outros apps).

## Open Investment
Parte do Open Finance focada em dados de **investimentos**, facilitando a portabilidade de informações e a comparação de produtos entre instituições.

## Open Insurance
Equivalente para **seguros, previdência aberta e capitalização**, regulado pela **Susep**.

> **Na prova:** a palavra-chave é **consentimento**. Sem ele, nenhum dado é compartilhado.
$md$);

select pg_temp.aula(4, 4, '4.6–4.7', 'Inteligência artificial, fintechs e meios de pagamento', 12, $md$
## Inteligência artificial no mercado financeiro
- **Usos:** análise de crédito, prevenção a fraudes, chatbots, robôs de investimento (robo-advisors), personalização de ofertas.
- **Cuidados:** vieses nos dados que geram decisões discriminatórias, explicabilidade das decisões, proteção de dados (LGPD) e supervisão humana. A responsabilidade pela recomendação continua sendo da instituição.

## Fintechs
Empresas que usam tecnologia para oferecer serviços financeiros. Modalidades reguladas pelo CMN/BCB:
- **SCD (Sociedade de Crédito Direto):** empresta com recursos próprios.
- **SEP (Sociedade de Empréstimo entre Pessoas):** conecta quem empresta a quem toma (peer-to-peer).
- **Instituições de pagamento:** contas de pagamento, cartões pré-pagos, credenciamento.

## Meios de pagamento
- **Pix:** instantâneo, gratuito para pessoa física na maioria das transações, com funcionalidades como Pix Cobrança e Pix Automático.
- **Arranjos de pagamento:** regras que permitem pagamentos (bandeiras de cartão, Pix).
- **Carteiras digitais** e **pagamento por aproximação**.

Inovação aumenta a concorrência e a inclusão financeira, mas também abre espaço para golpes. Orientar o cliente faz parte do trabalho.
$md$);
