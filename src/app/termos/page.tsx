import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { PRIVACY_UPDATED_AT } from "@/lib/site";

export const metadata: Metadata = { title: "Termos de Uso" };

const body = `
Ao criar uma conta no minhaCPA, você concorda com estes termos.

## 1. O que é o minhaCPA
Uma plataforma gratuita de estudo com aulas e simulados para as certificações da ANBIMA (CPA, C-Pro R e C-Pro I). O minhaCPA é **independente** e **não tem vínculo** com a ANBIMA. Aprovação no simulado não garante aprovação na prova oficial.

## 2. Conteúdo
As aulas seguem os Programas Detalhados publicados pela ANBIMA, mas regras, alíquotas e normas mudam. Sempre confira a versão vigente do programa e da legislação antes da prova. O conteúdo é educacional e **não é recomendação de investimento**.

## 3. Sua conta
- Use dados verdadeiros e mantenha sua senha em sigilo. A conta é pessoal e intransferível.
- Você é responsável pelas atividades feitas com sua conta.
- Você pode excluir sua conta quando quiser em **Conta → Privacidade e dados**.

## 4. Uso permitido
Não é permitido tentar acessar dados de outros alunos ou o gabarito fora das regras do site, automatizar acessos em volume, copiar o banco de questões para redistribuição, nem usar a plataforma para qualquer fim ilegal. Contas que violarem estes termos podem ser suspensas.

## 5. Propriedade intelectual
Os textos das aulas, as questões e o visual do site pertencem ao minhaCPA. Você pode usá-los para estudo pessoal.

## 6. Disponibilidade
Fazemos o possível para manter o site no ar e os dados corretos, mas o serviço é oferecido como está, sem garantia de funcionamento ininterrupto.

## 7. Privacidade
O tratamento dos seus dados está descrito na [Política de Privacidade](/privacidade).

## 8. Alterações
Podemos atualizar estes termos. Mudanças relevantes serão avisadas na plataforma.

## 9. Lei aplicável
Estes termos seguem a legislação brasileira, inclusive o Código de Defesa do Consumidor e a LGPD.
`;

export default function Page() {
  return <LegalPage kicker="Legal" title="Termos de Uso" updated={PRIVACY_UPDATED_AT} body={body} />;
}
