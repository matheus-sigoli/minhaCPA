import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { PRIVACY_UPDATED_AT, PRIVACY_VERSION, privacyContact } from "@/lib/site";

export const metadata: Metadata = { title: "Política de Privacidade" };

const contact = privacyContact
  ? `pelo e-mail **${privacyContact}**`
  : "pela área **Conta → Privacidade e dados**, depois de entrar";

const body = `
Esta política explica como o minhaCPA trata dados pessoais, de acordo com a **Lei Geral de Proteção de Dados (Lei 13.709/2018, LGPD)**. Versão ${PRIVACY_VERSION}.

## 1. Quem é o controlador
O minhaCPA é uma plataforma independente de estudo para as certificações ANBIMA, responsável (controlador) pelos dados tratados aqui. Fale com a gente sobre privacidade ${contact}.

## 2. Quais dados coletamos
| Dado | Quando | Para quê |
|---|---|---|
| Nome e e-mail | No cadastro | Identificar sua conta, permitir login e enviar e-mails de confirmação e recuperação de senha |
| Senha | No cadastro | Autenticação. Guardamos só um **hash** criptográfico; ninguém consegue ver sua senha |
| Aulas concluídas | Ao marcar uma aula | Mostrar seu progresso |
| Simulados, treinos e respostas | Ao fazer tentativas | Corrigir, calcular notas e mostrar seu desempenho |
| Data do aceite desta política | No cadastro ou no aceite | Comprovar a ciência da política |
| Dados técnicos (IP, navegador, data e hora de acesso) | Ao usar o site | Segurança, prevenção de abuso e registro de acesso exigido pelo Marco Civil da Internet |

**Não** coletamos CPF, telefone, endereço, dados bancários nem dados sensíveis (saúde, religião, origem racial etc.). Não pedimos dados que você não precise informar.

## 3. Bases legais
- **Execução de contrato** (art. 7º, V): para criar e manter sua conta e oferecer as aulas e simulados.
- **Cumprimento de obrigação legal** (art. 7º, II): guarda de registros de acesso exigida pelo Marco Civil da Internet (Lei 12.965/2014).
- **Legítimo interesse** (art. 7º, IX): segurança da plataforma e prevenção de fraudes e abusos, sempre de forma proporcional.

## 4. Cookies
Usamos apenas **cookies essenciais** de sessão, que mantêm você conectado com segurança (marcados como *HttpOnly*, *Secure* e *SameSite*). Não usamos cookies de publicidade, rastreadores de terceiros ou ferramentas de analytics. Por serem estritamente necessários, eles não dependem de consentimento; sem eles não é possível entrar na conta.

## 5. Com quem compartilhamos
Não vendemos nem alugamos dados. Compartilhamos apenas com **operadores** que prestam serviços para o funcionamento do site, sob contrato e com obrigação de segurança:
- **Supabase**: banco de dados e autenticação. Os dados ficam armazenados em servidores na região de **São Paulo (Brasil)**.
- **Vercel**: hospedagem do site. Pode processar dados técnicos de acesso em servidores fora do Brasil, com as salvaguardas do art. 33 da LGPD (cláusulas contratuais de proteção de dados).

Também podemos compartilhar dados quando houver **ordem judicial** ou requisição legal de autoridade competente.

## 6. Por quanto tempo guardamos
- **Dados da conta e de estudo:** enquanto sua conta existir. Ao excluir a conta, apagamos tudo do banco na hora.
- **Cópias de segurança** dos provedores podem levar alguns dias para expirar e não são usadas para nenhuma outra finalidade.
- **Registros de acesso:** pelo prazo mínimo exigido em lei (6 meses, pelo Marco Civil da Internet).

## 7. Seus direitos
Pelo art. 18 da LGPD, você pode, a qualquer momento:
- **Confirmar e acessar** seus dados;
- **Corrigir** dados incompletos, inexatos ou desatualizados;
- **Pedir anonimização, bloqueio ou eliminação** de dados desnecessários ou tratados em desconformidade;
- **Receber seus dados** em formato estruturado (portabilidade);
- **Eliminar** os dados tratados com seu consentimento;
- Saber **com quem compartilhamos** seus dados;
- **Revogar o consentimento** e se opor a tratamentos;
- Pedir **revisão** de decisões automatizadas (não tomamos decisões automatizadas que afetem você);
- **Reclamar à ANPD** (Autoridade Nacional de Proteção de Dados).

Acesso, correção, download (portabilidade) e exclusão da conta são feitos por você mesmo, na hora, em **Conta → Privacidade e dados**. Outros pedidos são respondidos em até **15 dias**.

## 8. Segurança
Usamos conexão criptografada (HTTPS), senhas com hash, cookies de sessão protegidos, regras de acesso no banco que isolam os dados de cada aluno, e o gabarito das questões fica separado e inacessível até a entrega do simulado. Em caso de incidente de segurança que possa trazer risco relevante, comunicaremos os titulares afetados e a ANPD, como manda o art. 48 da LGPD.

## 9. Menores de idade
O minhaCPA é voltado a quem estuda para certificações profissionais e se destina a maiores de 18 anos. Se você tem menos de 18, use a plataforma apenas com autorização de um responsável legal.

## 10. Mudanças nesta política
Se mudarmos esta política de forma relevante, avisaremos dentro da plataforma e pediremos um novo aceite. A versão e a data ficam no topo da página.
`;

export default function Page() {
  return <LegalPage kicker="Privacidade" title="Política de Privacidade" updated={PRIVACY_UPDATED_AT} body={body} />;
}
