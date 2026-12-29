export type Secao = { h: string; p?: string[]; l?: string[] };
export type DocLegal = { slug: string; titulo: string; resumo: string; secoes: Secao[] };

/** Mudou o texto? Atualize as duas datas. */
export const LEGAL_DATA = '29 de dezembro de 2026';
export const LEGAL_ISO = '2026-12-29';
/** Endereço medido pelo Portal de Sistemas para o quadro do SLA. */
export const LEGAL_URL = 'https://blog.restpedacinhodoceu.com.br';

/** Os textos descrevem o que o código faz hoje. Mudou cookie, login ou fornecedor, mude aqui também. */
export const LEGAL: DocLegal[] = [
  {
    slug: "termos",
    titulo: "Termos de Uso",
    resumo: "O que você pode e não pode fazer, e o que esperar do sistema.",
    secoes: [
      {
        h: "1. O que é",
        p: [
          "O blog do restaurante Pedacinho do Céu: histórias da casa, receitas, a praia e o bairro do Pântano do Sul."
        ]
      },
      {
        h: "2. Quem pode usar",
        p: [
          "A leitura é aberta a todos e não pede conta. O painel de escrita é só da equipe do restaurante e não tem cadastro."
        ]
      },
      {
        h: "3. O que não pode",
        p: [
          "Tentar entrar sem autorização, testar senhas, derrubar o serviço ou procurar falhas sem combinar antes. Se achou uma falha, avise pelo formulário de contato.",
          "Usar o formulário de contato ou o da newsletter para enviar propaganda ou o e-mail de outra pessoa.",
          "Copiar telas, textos ou marca para se passar pelo sistema."
        ]
      },
      {
        h: "4. Limites",
        p: [
          "Os textos são informação geral. Preço, horário e prato do dia mudam: confirme com o restaurante antes de ir.",
          "O sistema é oferecido como está. O responsável responde por danos causados por dolo ou culpa e nos casos em que a lei não permite afastar a responsabilidade, inclusive o Código de Defesa do Consumidor quando ele se aplicar."
        ]
      },
      {
        h: "5. Preço",
        p: [
          "A leitura e a newsletter são gratuitas."
        ]
      },
      {
        h: "6. Mudanças, lei e foro",
        p: [
          "As páginas funcionam pelo teclado (Tab, Enter e Esc). Se alguma parte não funcionar com o seu leitor de tela, avise pelo contato que ela é corrigida.",
          "Se estes termos mudarem, a data no topo da página muda junto.",
          "Vale a lei brasileira. O foro é o da comarca de Florianópolis, Santa Catarina, sem tirar do consumidor o direito de usar o foro da própria cidade."
        ]
      }
    ]
  },
  {
    slug: "privacidade",
    titulo: "Política de Privacidade",
    resumo: "Quais dados são tratados, para quê e com quem.",
    secoes: [
      {
        h: "1. Quem é responsável",
        p: [
          "Quem decide sobre os dados é o Bar e Restaurante Pedacinho do Céu, na Praia do Pântano do Sul, 430, Florianópolis, Santa Catarina (controlador). O sistema é feito e mantido por Estevam Souza, desenvolvedor, pessoa física, no Brasil. Fale por aqui: [formulário de contato](https://www.estevamsouza.com.br/contact). Ele trata os dados em nome do restaurante (operador)."
        ]
      },
      {
        h: "2. Dados de quem visita o site",
        l: [
          "Contagem de páginas somada por hora: endereço da página, site de origem e tipo de aparelho. Não há nome, IP nem código que identifique a pessoa.",
          "Newsletter: o e-mail digitado e a página de onde veio. Base legal: consentimento, que pode ser retirado pelo link de saída.",
          "Contato: nome, e-mail e mensagem.",
          "Limite contra abuso: o IP vira um código embaralhado, usado só para contar tentativas.",
          "Conversa do chat: o que você escrever, os arquivos que mandar e o e-mail, se você deixar. Serve para responder e retomar o assunto, e fica no servidor de atendimento do responsável (Chatwoot, na Contabo). Não mande senha nem documento.",
          "Registro técnico do servidor: IP, horário e endereço pedido, para segurança e para resolver defeitos."
        ],
        p: [
          "Base legal: legítimo interesse em manter o site seguro e responder quem escreve (LGPD, art. 7º, IX)."
        ]
      },
      {
        h: "3. Dados de quem entra no sistema",
        l: [
          "Conta de quem escreve: nome, e-mail e senha (só o resumo).",
          "Sessões abertas: tipo de aparelho, navegador e último uso.",
          "Autores publicados: nome, foto e apresentação, visíveis a todos."
        ]
      },
      {
        h: "4. Com quem os dados passam",
        l: [
          "Vercel, Estados Unidos: hospeda as páginas e as rotas do sistema e registra os pedidos recebidos.",
          "Contabo, empresa alemã: servidor próprio, fora do Brasil, onde ficam o banco de dados (Supabase instalado nesse servidor) e os logins.",
          "YouTube (Google), Estados Unidos: vídeos dentro de alguns posts, no modo sem cookies até você tocar em reproduzir."
        ],
        p: [
          "Nada é vendido nem usado para anúncio. Pode haver entrega por ordem judicial."
        ]
      },
      {
        h: "5. Fora do Brasil",
        p: [
          "Parte desses fornecedores fica fora do Brasil, e a transferência segue os contratos de tratamento de dados que cada um oferece (LGPD, arts. 33 a 36)."
        ]
      },
      {
        h: "6. Por quanto tempo",
        p: [
          "Os prazos estão na [Política de Retenção e Descarte](/legal/retencao)."
        ]
      },
      {
        h: "7. Seus direitos",
        p: [
          "Você pode pedir confirmação, acesso, correção, cópia ou eliminação dos seus dados, e se opor ao tratamento, pelo [formulário de contato](https://www.estevamsouza.com.br/contact) ou direto com o restaurante. A resposta sai em até 15 dias. Se não ficar satisfeito, procure a [ANPD](https://www.gov.br/anpd)."
        ]
      },
      {
        h: "8. Crianças e adolescentes",
        p: [
          "O blog não é dirigido a crianças e não pede idade. Menor de 16 anos só deve se inscrever na newsletter com a autorização do responsável. Se um responsável pedir, o e-mail é apagado."
        ]
      },
      {
        h: "9. Inteligência artificial",
        p: [
          "O responsável não usa os dados para treinar modelo de inteligência artificial, e só faria isso com autorização por escrito de quem é dono deles.",
          "Este sistema não envia dados para serviços de inteligência artificial."
        ]
      },
      {
        h: "10. E-mail de divulgação",
        p: [
          "A newsletter só chega a quem digitou o próprio e-mail no formulário dela. Escrever pelo contato não inscreve ninguém. Toda edição traz o link para sair, sem precisar de senha nem de explicar o motivo."
        ]
      },
      {
        h: "11. Ver, corrigir e apagar",
        p: [
          "Quem entra no sistema vê os próprios dados nas telas dele. Para receber uma cópia, corrigir ou apagar, use o [formulário de contato](https://www.estevamsouza.com.br/contact). O pedido é grátis e não precisa de justificativa."
        ]
      }
    ]
  },
  {
    slug: "cookies",
    titulo: "Política de Cookies",
    resumo: "O que fica guardado no seu navegador.",
    secoes: [
      {
        h: "1. Visitando o site",
        p: [
          "Ler o blog não grava cookie. Por isso não há aviso pedindo permissão.",
          "A contagem de visitas é própria, sem cookie e sem identificar a pessoa.",
          "Chat: se você mandar mensagem, o navegador guarda o código da conversa, para você continuar de onde parou. Sem mensagem, nada é guardado pelo chat."
        ]
      },
      {
        h: "2. Entrando no sistema",
        l: [
          "`__Host-comandante`: mantém conectado quem escreve, por até 14 dias. O JavaScript da página não consegue ler."
        ],
        p: [
          "São dados necessários ou de preferência sua. Nenhum serve para publicidade."
        ]
      },
      {
        h: "3. De outras empresas",
        l: [
          "YouTube: pode gravar dados quando você toca para ver um vídeo."
        ]
      },
      {
        h: "4. Como apagar",
        p: [
          "Limpe os dados do site nas configurações do navegador. Quem estiver conectado precisará entrar de novo."
        ]
      }
    ]
  },
  {
    slug: "lgpd",
    titulo: "LGPD: como cumprimos",
    resumo: "Como a Lei Geral de Proteção de Dados é seguida na prática.",
    secoes: [
      {
        h: "1. Papéis",
        p: [
          "Quem decide sobre os dados é o Bar e Restaurante Pedacinho do Céu, na Praia do Pântano do Sul, 430, Florianópolis, Santa Catarina (controlador). O sistema é feito e mantido por Estevam Souza, desenvolvedor, pessoa física, no Brasil. Fale por aqui: [formulário de contato](https://www.estevamsouza.com.br/contact). Ele trata os dados em nome do restaurante (operador)."
        ]
      },
      {
        h: "2. Princípios na prática",
        l: [
          "Necessidade: a contagem de visitas soma números e não guarda quem visitou.",
          "Necessidade: a newsletter só pede o e-mail.",
          "Transparência: estas páginas dizem o que é tratado e onde fica.",
          "Segurança: medidas descritas na [Política de Segurança da Informação](/legal/seguranca-informacao)."
        ]
      },
      {
        h: "3. Bases legais usadas",
        l: [
          "Consentimento: envio da newsletter.",
          "Legítimo interesse: segurança, contagem de visitas e resposta a quem escreve.",
          "Execução do serviço: manter conectado quem escreve."
        ]
      },
      {
        h: "4. Fornecedores que tratam dados",
        l: [
          "Vercel, Estados Unidos: hospeda as páginas e as rotas do sistema e registra os pedidos recebidos.",
          "Contabo, empresa alemã: servidor próprio, fora do Brasil, onde ficam o banco de dados (Supabase instalado nesse servidor) e os logins.",
          "YouTube (Google), Estados Unidos: vídeos dentro de alguns posts, no modo sem cookies até você tocar em reproduzir."
        ]
      },
      {
        h: "5. Pedidos sobre dados pessoais",
        p: [
          "Estevam Souza recebe os pedidos pelo [formulário de contato](https://www.estevamsouza.com.br/contact) e resolve junto com o restaurante. Diga qual sistema e qual pedido; não mande senha nem documento na primeira mensagem.",
          "A resposta sai em até 15 dias."
        ]
      },
      {
        h: "6. Incidente",
        p: [
          "Se um incidente puder causar risco ou dano relevante, a ANPD e as pessoas afetadas são avisadas em até 3 dias úteis, como pede a Resolução CD/ANPD nº 15/2024."
        ]
      }
    ]
  },
  {
    slug: "licenca",
    titulo: "Licença de Uso do Software",
    resumo: "O que a licença permite.",
    secoes: [
      {
        h: "1. De quem é",
        p: [
          "O código e as telas do Blog do Pedacinho do Céu são de Estevam Souza, com todos os direitos reservados (Leis 9.609/1998 e 9.610/1998). O repositório é próprio e não tem licença de código aberto.",
          "O nome, a marca e as fotos do Pedacinho do Céu são do restaurante."
        ]
      },
      {
        h: "2. O que quem tem acesso pode fazer",
        p: [
          "Usar o sistema para a finalidade dele, enquanto o acesso estiver liberado. A licença é pessoal, sem exclusividade e não pode ser repassada.",
          "Os dados lançados continuam sendo de quem os lançou."
        ]
      },
      {
        h: "3. O que não pode",
        p: [
          "Copiar, vender, alugar, publicar o código ou criar um produto derivado sem autorização por escrito. A engenharia reversa só é permitida nos casos previstos em lei."
        ]
      },
      {
        h: "4. Partes de terceiros",
        p: [
          "Bibliotecas de código aberto usadas no sistema continuam com as licenças delas."
        ]
      },
      {
        h: "5. Fim da licença",
        p: [
          "O acesso termina quando o responsável o retira ou quando estas regras são descumpridas."
        ]
      }
    ]
  },
  {
    slug: "dados",
    titulo: "Acordo de Tratamento de Dados (operador)",
    resumo: "Regras para tratar dados em nome do restaurante que usa o sistema.",
    secoes: [
      {
        h: "1. Quando vale",
        p: [
          "Vale para os dados que o Pedacinho do Céu guarda no sistema: contas de quem escreve, autores, mensagens de contato e e-mails da newsletter."
        ]
      },
      {
        h: "2. Papéis",
        p: [
          "O restaurante é o controlador: decide quais dados entram e por quê. Estevam Souza é o operador: trata os dados só para prestar o serviço e seguindo as instruções do restaurante (LGPD, art. 39)."
        ]
      },
      {
        h: "3. Obrigações do operador",
        l: [
          "Usar os dados só para a finalidade combinada.",
          "Manter sigilo e dar acesso só a quem precisa.",
          "Aplicar as medidas da [Política de Segurança da Informação](/legal/seguranca-informacao).",
          "Avisar o restaurante em até 48 horas depois de confirmar um incidente com os dados dele.",
          "Ajudar o restaurante a responder pedidos de titulares e da ANPD."
        ]
      },
      {
        h: "4. Suboperadores",
        l: [
          "Vercel, Estados Unidos: hospeda as páginas e as rotas do sistema e registra os pedidos recebidos.",
          "Contabo, empresa alemã: servidor próprio, fora do Brasil, onde ficam o banco de dados (Supabase instalado nesse servidor) e os logins.",
          "YouTube (Google), Estados Unidos: vídeos dentro de alguns posts, no modo sem cookies até você tocar em reproduzir."
        ],
        p: [
          "Um fornecedor novo é informado nesta página antes de começar a tratar os dados."
        ]
      },
      {
        h: "5. Obrigações do restaurante",
        p: [
          "Ter base legal para os dados, informar as pessoas, manter a lista de acessos em dia e não lançar dado sensível que o sistema não peça."
        ]
      },
      {
        h: "6. Fim do serviço",
        p: [
          "Os dados são devolvidos ou apagados em até 30 dias, salvo o que a lei mandar guardar."
        ]
      }
    ]
  },
  {
    slug: "retencao",
    titulo: "Política de Retenção e Descarte de Dados",
    resumo: "Por quanto tempo cada dado fica e como é apagado.",
    secoes: [
      {
        h: "1. Prazos",
        l: [
          "E-mail da newsletter: até você sair pelo link ou pedir a exclusão.",
          "Mensagens de contato: até serem apagadas no painel ou a pedido.",
          "Sessão de quem escreve: 14 dias no máximo.",
          "Código usado no limite de tentativas: 1 dia.",
          "Versões antigas de um post: as 60 mais novas.",
          "Contagem de visitas: sem prazo, porque não identifica ninguém."
        ]
      },
      {
        h: "2. Como é apagado",
        p: [
          "O que tem prazo automático some sozinho. O resto é apagado do banco pelo responsável, por limpeza manual ou a pedido do titular."
        ]
      },
      {
        h: "3. Cópias de segurança",
        p: [
          "A equipe pode baixar uma cópia do conteúdo pelo painel.",
          "Um dado apagado pode continuar em uma cópia de segurança até ela ser substituída. Se a cópia for restaurada, a exclusão é refeita."
        ]
      },
      {
        h: "4. Quando não apagamos na hora",
        p: [
          "Quando a lei manda guardar ou quando o dado é prova em uma disputa."
        ]
      },
      {
        h: "5. Como pedir",
        p: [
          "Pelo [formulário de contato](https://www.estevamsouza.com.br/contact), com resposta em até 15 dias."
        ]
      }
    ]
  },
  {
    slug: "sla",
    titulo: "Acordo de Nível de Serviço (SLA)",
    resumo: "A meta de disponibilidade, os números medidos e o atendimento.",
    secoes: [
      {
        h: "1. O que este acordo cobre",
        p: [
          "O endereço público do Blog do Pedacinho do Céu e as telas que ele abre."
        ]
      },
      {
        h: "2. Meta e medição",
        p: [
          "A meta é ficar no ar 99,5% do tempo. Uma checagem externa abre o endereço a cada 5 minutos; se falhar, tenta até três vezes antes de contar como queda. O resultado dos últimos 30 dias aparece no quadro desta página.",
          "É uma meta, não uma garantia: não há crédito nem multa por parada."
        ]
      },
      {
        h: "3. Atendimento",
        l: [
          "Falha de segurança ou suspeita de vazamento: tratada antes de tudo.",
          "Sistema fora do ar: correção no mesmo dia, sempre que possível.",
          "Defeito que não impede o uso e sugestão: sem prazo fixo."
        ],
        p: [
          "Canal: [formulário de contato](https://www.estevamsouza.com.br/contact)."
        ]
      },
      {
        h: "4. Manutenção",
        p: [
          "Uma atualização troca a versão no ar sem parar o sistema na maior parte das vezes. Pode haver alguns segundos de falha, sem aviso."
        ]
      },
      {
        h: "5. Fora deste acordo",
        p: [
          "Internet de quem acessa e parada de fornecedores: Vercel, Contabo, YouTube (Google)."
        ]
      },
      {
        h: "6. Prazos contratados",
        p: [
          "Quem precisar de prazo garantido precisa de um contrato próprio, por escrito."
        ]
      }
    ]
  },
  {
    slug: "seguranca-informacao",
    titulo: "Política de Segurança da Informação",
    resumo: "Como o sistema e os dados são protegidos.",
    secoes: [
      {
        h: "1. Objetivo",
        p: [
          "Proteger a confidencialidade, a integridade e a disponibilidade das informações, com medidas proporcionais ao risco de cada dado."
        ]
      },
      {
        h: "2. Medidas em vigor",
        l: [
          "Senha guardada só como resumo (scrypt), nunca em texto.",
          "Limite de tentativas por endereço e por conta na entrada.",
          "Sessão em cookie que o JavaScript não lê, com lista de aparelhos conectados.",
          "Os formulários só aceitam pedidos vindos do próprio site e têm campo contra robôs.",
          "HTTPS em todos os endereços e HSTS. Política de conteúdo (CSP) que recusa origens desconhecidas e impede abrir o blog em moldura."
        ]
      },
      {
        h: "3. Acesso",
        p: [
          "Cada pessoa tem só o acesso de que precisa. Quem sai da equipe perde o acesso.",
          "Chaves que dão acesso ao banco ficam só no servidor, nunca no navegador."
        ]
      },
      {
        h: "4. Mudanças no sistema",
        p: [
          "O código fica em repositório privado com histórico, e a versão anterior continua disponível para voltar atrás se uma atualização falhar."
        ]
      },
      {
        h: "5. Incidentes",
        l: [
          "Conter: tirar o acesso e trocar as chaves afetadas.",
          "Investigar pelos registros disponíveis.",
          "Corrigir e registrar a causa.",
          "Avisar a ANPD e as pessoas afetadas quando houver risco ou dano relevante."
        ]
      },
      {
        h: "6. Achou uma falha?",
        p: [
          "Avise pelo [formulário de contato](https://www.estevamsouza.com.br/contact), sem publicar antes. Não acesse dados de outras pessoas nem derrube o serviço para provar."
        ]
      },
      {
        h: "7. Revisão",
        p: [
          "Esta política é revista uma vez por ano e depois de qualquer incidente relevante."
        ]
      }
    ]
  }
];

export const docLegal = (slug: string) => LEGAL.find((d) => d.slug === slug);
