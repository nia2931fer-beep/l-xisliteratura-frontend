## paleta de cores 

|Cor                | codigo HEX                  | titulo da cor 
|Off-white          | #e1d8c4                   | primary
|Off-white escuro   | #rgba(223, 193, 130, 1)   | primary dark
|Verde-sálvia       | #728975                   | secundary
|Verde-sálvia dark  | #5a705dff                 | secundary dark
|laranja claro      | #eadfc7                   | botao claro
|laranja claro      | #bdac89ff                 | botao claro escuro
|laranja claro      | #eadfc7                   | texto principal claro
|preto              | #000000                   | texto principal
|cinza              | #55575e                   | testo secundario
|Amarelo claro      | #e4e2ce                   | quadrado claro

# Paleta de Cores

A identidade visual do projeto utiliza uma paleta de cores definida para garantir **consistência, hierarquia visual e reconhecimento da marca** em todas as telas da aplicação.

A paleta está organizada em:

- Cores principais da marca
- Cores secundárias
- Cores neutras
- Cores de estado
- Tokens semânticos
- Regras de utilização

---

## 1. Cores Principais

As cores principais representam a identidade visual da marca e devem ser utilizadas nos elementos mais importantes da interface.

| Cor | HEX | Token | Uso |
|---|---|---|---|
| Cor Principal | `#e1d8c4` | `primary` | Ações principais e elementos de destaque |
| Cor Principal Escura | `#rgba(223, 193, 130, 1)   ` | `primary-dark` | Hover, foco e estados pressionados |
| Cor Secundária | `#728975` | `secondary` | Ações secundárias e elementos de apoio |
| Cor Secundária Escura | `#5a705dff` | `secondary-dark` | Hover e estados ativos |

---

## 2. Cores Neutras

As cores neutras são utilizadas para estruturar a interface e criar hierarquia entre fundos, cards, textos e bordas.

| Cor | HEX | Token | Uso |
|---|---|---|---|
| Background | `#e1d8c4` | `background` | Fundo principal da aplicação |
| Surface | `#728975` | `surface` | Cards, painéis e áreas de conteúdo |
| Surface Raised | `#eadfc7` | `surface-raised` | Modais, dropdowns e elementos elevados |
| Texto Principal | `#000000` | `on-surface` | Títulos e textos principais |
| Texto Secundário | `#55575e` | `on-surface-muted` | Descrições e informações secundárias |
| Outline | `#e1d8c4` | `outline` | Bordas e divisores |

---

## 3. Cores de Estado

As cores de estado comunicam situações específicas para o usuário.

| Estado | HEX | Token | Uso |
|---|---|---|---|
| Sucesso | `#828a72` | `success` | Operações realizadas com sucesso |
| Atenção | `#000000` | `warning` | Alertas e situações que exigem atenção |
| Erro | `#000000` | `danger` | Erros e ações destrutivas |
| Destaque | `#828a72` | `accent` | Informações ou elementos de destaque |

---

## 4. Tokens de Design

Os componentes da interface devem utilizar **tokens semânticos** em vez de valores HEX diretamente.

Isso facilita a manutenção do projeto e permite alterar a identidade visual sem precisar modificar todos os componentes individualmente.

```css
:root {

  /* ================================
     CORES DE FUNDO E SUPERFÍCIE
     ================================ */

  --background: #e1d8c4;
  --surface: #728975;
  --surface-raised: #eadfc7;


  /* ================================
     TEXTOS E CONTRASTES
     ================================ */

  --on-surface: #000000;
  --on-surface-muted: #55575e;
  --outline: #e1d8c4;


  /* ================================
     CORES DA MARCA
     ================================ */

  --primary: #e1d8c4;
  --primary-dark: #rgba(223, 193, 130, 1);

  --secondary: #728975;
  --secondary-dark: #5a705dff;


  /* ================================
     CORES DE DESTAQUE E ESTADOS
     ================================ */

  --accent: #828a72;

  --success: #828a72;
  --warning: #000000;
  --danger: #000000;

c
  /* ================================
     CORES DE TEXTO
     ================================ */

  --text-heading: var(--on-surface);
  --text-body: var(--on-surfae);
  --text-muted: var(--on-surface-muted);
  --text-inverse: var(--surface-raised);

  --text-link: var(--primary-dark);
  --text-link-hover: var(--primary);


  /* ================================
     SUPERFÍCIES
     ================================ */

  --surface-page: var(--background);
  --surface-card: var(--surface);
  --surface-sunken: var(--background);


  /* ================================
     BORDAS
     ================================ */

  --border-subtle: var(--outline);
  --border-default: var(--outline);


  /* ================================
     ACENTOS
     ================================ */

  --accent-primary: var(--primary);
  --accent-primary-hover: var(--primary-dark);

  --accent-secondary: var(--secondary);
  --accent-secondary-hover: var(--secondary-dark);


  /* ================================
     ACESSIBILIDADE
     ================================ */

  --focus-ring: var(--primary);
}
```
# Tipografia

## fontes utilizadas

-Larken 
-Open Sans

# Efeitos
  --shadow-clay-sm são as sombras presentes nos botões do site 
  --radaius-clay-sm é  arredondameno da borda 

# Style

A pasta style serve para organizar pastas que contem o css.

# Components

A pasta components serve para organizar componentes do css.

# Pages

a pasta pages serve para organizar as paginas a serem desenvolvidas tendo o css.

# Tokens do projeto
 
Este projeto usa tokens para manter a identidade visual consistente. Cada token tem um nome e um objetivo, para facilitar o uso do design em toda a interface.
 
## Cores
 
### --background
- Valor: #e1d8c4
- O que é: cor de fundo principal das páginas.
- Para que serve: criar o fundo base da interface.
 
### --surface
- Valor: #e1d8c4
- O que é: fundo dos cards e painéis.
- Para que serve: separar blocos de conteúdo do fundo principal.
 
### --surface-raised
- Valor: #eadfc7
- O que é: superfície destacada.
- Para que serve: elementos que precisam chamar mais atenção, como cards, dropdowns e modais.
 
### --on-surface
- Valor: #000000
- O que é: cor do texto principal.
- Para que serve: títulos e textos principais em fundos claros.
 
### --on-surface-muted
- Valor: #55575e
- O que é: texto secundário.
- Para que serve: descrições, legendas e informações complementares.
 
### --outline
- Valor: #e1d8c4
- O que é: cor para a borda sutil.
- Para que serve: dividir áreas sem deixar o layout pesado.
 
### --primary
- Valor: #708FFF
- O que é: cor principal da marca.
- Para que serve: botões, ações principais e destaques mais importantes.
 
### --primary-dark
- Valor: #rgba(223, 193, 130, 1)
- O que é: tom mais escuro da cor principal.
- Para que serve: hover, clique e estados ativos.
 
### --secondary
- Valor: #728975
- O que é: cor que acompanha a marca  não sendo a principal.
- Para que serve: elementos secundários e apoio visual.
 
### --accent
- Valor: #828a72
- O que é: cor de destaque.
- Para que serve: reforçar elementos importantes sem ser a ação principal.
 
### --success
- Valor: #828a72
- O que é: cor de que está tudo correto.
- Para que serve: indicar confirmação, conclusão e estados positivos.
 
### --warning
- Valor: #000000
- O que é: cor de atenção.
- Para que serve: alertas e avisos leves.
 
### --danger
- Valor: #000000
- O que é: cor de erro ou alerta forte.
- Para que serve: avisos críticos e ações que exigem cuidado.
 
### --text-heading
- Valor: var(--on-surface)
- O que é: cor dos títulos principais .
- Para que serve: manter títulos com aparência consistente.
 
### --text-body
- Valor: var(--on-surface)
- O que é: cor do texto principal.
- Para que serve: manter os textos do corpo uniformes.
 
### --text-muted
- Valor: var(--on-surface-muted)
- O que é: cor dos texto secundário.
- Para que serve: textos auxiliares e menos importantes.
 
### --text-link
- Valor: var(--primary-pressed)
- O que é: cor de um link.
- Para que serve: links dentro da interface.
 
### --text-link-hover
- Valor: var(--primary)
- O que é: cor de link em hover.
- Para que serve: feedback visual ao passar o mouse.
 
### --focus-ring
- Valor: var(--primary)
- O que é: contorno de destaque do usuário pelo techado.
- Para que serve: mostrar em qual elemento o usuário está navegando pelo teclado.
 
### --disabled
- Valor: var(--on-surface-muted)
- O que é: cor que mostra que o botão não está funcionando.
- Para que serve: indicar que um botão ou campo não está disponível.
 
## Spacing
 
### --space-1 a --space-20
- Valores: 4px, 8px, 12px, 16px, 20px, 24px, 28px, 32px, 40px, 48px, 64px, 80px
- O que é: e a quantidade de espaçamento determinado.
- Para que serve: controlar distância entre elementos, margens e preenchimentos.
 
### --container-max-width
- Valor: 1200px
- O que é: largura máxima do conteúdo principal.
- Para que serve: manter o layout centralizado e legível.
 
### --container-narrow-max-width
- Valor: 800px
- O que é: largura máxima de blocos mais estreitos.
- Para que serve: textos e conteúdos com leitura mais focada.
 
## Breakpoints
 
### --breakpoint-tablet
- Valor: 768px
- O que é: é o tango ideial para ver no tablet.
- Para que serve: ajustar o layout em telas médias.
 
### --breakpoint-desktop
- Valor: 1024px
- O que é: é o tamanho ideal para ver no desktop 
- Para que serve: ajustar a interface em telas maiores.
 
## Tipografia
 
Ainda não há tokens de tipografia definidos no arquivo de tipografia, por falta de instalação, então neste momento não existem variáveis específicas de fonte ou tamanho.
 
## Resumo
 
O style serve para organizar as pastas a onde tem o CSS.
Os components servem para guardar os componentes a serem utilizados.
Os tokens servem para padronizar o visual do projeto. Em vez de repetir valores no código, usamos nomes com significado para facilitar manutenção, organização e mudanças futuras. 
 
 Páginas do projeto

A pasta pages reúne as telas principais da aplicação. Cada página é responsável por organizar o conteúdo de uma rota específica e utiliza componentes reutilizáveis, hooks e arquivos de estilo próprios quando necessário.

LandingPage

A LandingPage é a página inicial pública da aplicação. Ela apresenta o projeto para o usuário antes do acesso à área autenticada.

A página é composta pelos seguintes blocos:

LandingHero: apresenta a chamada principal da aplicação.

LandingFeatures: apresenta os principais recursos disponíveis.

LandingBenefits: destaca os benefícios de utilizar a aplicação.

LandingCTA: apresenta uma chamada para ação para o usuário continuar para o sistema.

LandingFooter: exibe o rodapé da aplicação.

Essa página funciona como uma apresentação inicial do projeto e não depende de autenticação.

LoginPage

A LoginPage é responsável pela tela de entrada do usuário na aplicação.

Ela utiliza o componente LoginForm, que concentra o formulário de login, enquanto o arquivo LoginPage.module.css organiza o estilo específico da página.

O objetivo dessa tela é permitir que o usuário informe seus dados de acesso e entre na área autenticada do sistema.

RegisterPage

A RegisterPage é a tela de cadastro de novos usuários.

Ela utiliza o componente RegisterForm, responsável pelos campos e ações do cadastro, e o arquivo RegisterPage.module.css para os estilos específicos da página.

Essa página permite criar uma nova conta para utilizar os recursos de gerenciamento de tarefas.

RecoverPasswordPage

A RecoverPasswordPage é utilizada para a recuperação de acesso à conta.

Ela utiliza o componente RecoverPasswordForm, que concentra o formulário de recuperação de senha, e possui um arquivo de estilo próprio em styles/pages/RecoverPasswordPage.module.css.

A página existe para oferecer ao usuário uma alternativa quando ele não consegue acessar a conta com a senha atual.

DashboardPage

A DashboardPage apresenta um resumo das tarefas do usuário após o login.

A página utiliza o AuthContext para obter informações do usuário e o hook useTasks para carregar as tarefas.

O painel apresenta:

quantidade total de tarefas;

quantidade de tarefas pendentes;

quantidade de tarefas concluídas;

quantidade de tarefas atrasadas;

lista das próximas tarefas;

prioridade e prazo das tarefas;

estados vazios quando o usuário ainda não possui tarefas ou quando todas estão em dia.

Também utiliza componentes como StatCard, PriorityBadge, Card e PageStateBoundary para manter a interface organizada e reutilizável.

TaskPage

A TaskPage é a página responsável pelo gerenciamento das tarefas.

Ela permite criar, visualizar, filtrar e organizar as tarefas do usuário. A página utiliza o hook useTasks para carregar os dados e mantém os filtros atuais em um estado local.

Os principais recursos são:

criação de novas tarefas através do TaskForm;

busca por tarefas;

filtro por status;

filtro por prioridade;

ordenação das tarefas;

atualização da lista após alterações;

exibição da lista através do TaskList;

tratamento dos estados de carregamento e erro através do PageStateBoundary.

A configuração inicial dos filtros utiliza busca vazia, todos os status, todas as prioridades e ordenação por tarefas recentes.

AnalyticsPage

A AnalyticsPage apresenta informações sobre a produtividade do usuário a partir das tarefas cadastradas.

A página utiliza o hook useTasks para obter as tarefas e calcula indicadores automaticamente.

Os principais dados apresentados são:

taxa de conclusão das tarefas;

quantidade de tarefas concluídas nos últimos 7 dias;

quantidade de tarefas concluídas por dia;

quantidade de tarefas pendentes agrupadas por prioridade.

Os dados dos últimos sete dias são organizados para formar uma representação visual das tarefas concluídas. As tarefas pendentes também são agrupadas nas prioridades urgente, alta, media e baixa.

About

A About é a página de apresentação e informações sobre a aplicação.

Ela explica alguns dos conceitos utilizados no desenvolvimento do projeto, como:

componentização;

hooks do React;

roteamento;

autenticação;

gerenciamento de tarefas;

analytics.

A página utiliza o componente Card para organizar o conteúdo e o LandingFooter para finalizar a tela.

Também apresenta os créditos relacionados ao desenvolvimento da aplicação.

NotFoundPage

A NotFoundPage é exibida quando o usuário acessa uma rota que não existe.

A página apresenta o código de erro 404, uma mensagem informando que a página não foi encontrada e um botão para retornar ao início da aplicação.

Ela utiliza o componente Card e o componente de botão através dos estilos reutilizáveis definidos em Button.module.css.

Organização das páginas

As páginas utilizam uma estrutura baseada em componentes reutilizáveis. Dessa forma, elementos como formulários, cards, botões, estados de carregamento, filtros e listas podem ser utilizados em diferentes partes da aplicação sem duplicar código.

A organização principal é:

src/
├── pages/                 # páginas e telas da aplicação
├── components/            # componentes reutilizáveis
├── styles/
│   ├── pages/             # estilos específicos das páginas
│   ├── components/        # estilos dos componentes
│   └── tokens/             # tokens de design
├── hooks/                 # hooks personalizados
├── context/               # contextos globais, como autenticação
├── routes/                # configuração das rotas
├── services/              # serviços e armazenamento dos dados
└── utils/                 # funções auxiliares

Essa separação ajuda a manter o projeto organizado, facilita a manutenção e permite que cada parte da aplicação tenha uma responsabilidade bem definida.