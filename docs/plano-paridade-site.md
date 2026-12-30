# Plano: trazer para o CELC-Web tudo o que existe em celc.org.br

Levantamento feito em 28/12/2026 no site publicado (Wix), a partir do sitemap e dos links internos, comparado com a branch `develop` em `1b238b8`.

## Decisões aprovadas

| Assunto | Decisão |
| --- | --- |
| Gestão | **Fora do plano.** Nada de menu administrador, frequência de obreiros, tesouraria nova ou Área Restrita. As telas que já existem ficam como estão |
| Acesso à livraria | Botão **Login** no canto direito do cabeçalho. Depois de autenticar, segue para `/livraria`, como já acontece hoje |
| Páginas sem conteúdo | Existem, com ícone de obra e texto "em desenvolvimento" |
| Institucional | Uma página só, `/a-casa`. O estatuto fica em página própria, `/a-casa/estatuto`, porque é longo: assim tem índice, link direto, impressão e busca |
| Projetos sociais | Uma página só, `/projetos-sociais`. Mocidade e Recanto dos Idosos têm páginas separadas |
| Avisos | Em destaque no topo da home, com data de início e fim. Fora do período, somem sozinhos |
| Newsletter, "Jobs" e blog | Não trazer |

### Dados oficiais

- Sede inaugurada em **04/12/1977**.
- Atendimento ao público: **domingo, das 15h às 17h**.
- CEP **72.852-565**.
- E-mail **celuzdocaminho.celc@gmail.com**.
- "Trabalho e concórdia a todo custo": **Anjo Ismael**.

## Resumo

- O site tem 44 páginas no sitemap, mais a Área Restrita e 3 posts de blog.
- Do lado público, o projeto só tinha a home. Faltavam as páginas internas, os formulários de preces e de contato, as galerias, o mapa, o blog, os dados de doação e o PDF de projetos sociais.
- 16 páginas do site não têm conteúdo: 10 estão vazias (5 só agrupam o menu) e 6 têm apenas o título.

## O que existe lá e não existe aqui

Situação: ❌ não existe · 🟡 parcial · ✅ existe

### Institucional

| Página do site | Conteúdo lá | Aqui | Rota proposta |
| --- | --- | --- | --- |
| `/nossa-casa` (A CELC) | Vazia, só agrupa o menu | 🟡 parágrafo na home | `/a-casa` |
| `/missao` | Citação de Kardec e 3 objetivos | ❌ | `/a-casa#missao` |
| `/historico` | História de 1973 até a sede | ❌ | `/a-casa#historico` |
| `/estatuto` | Estatuto completo (cerca de 33 mil caracteres) | ❌ | `/a-casa/estatuto` |
| `/diretoria` | Diretoria Executiva e Conselho Fiscal | ❌ | `/a-casa#diretoria` |
| `/copia-diretoria-1` (Área Restrita) | Pede senha; conteúdo não verificado | — | não trazer |
| `/outras-casas` | Vazia, fora do menu | ❌ | não trazer |

### Atendimentos e terapias

| Página do site | Conteúdo lá | Aqui | Rota proposta |
| --- | --- | --- | --- |
| `/atendimentos` | Vazia, agrupa o menu | 🟡 card na home | `/atendimentos` |
| `/ao-publico` | Horário e 9 tipos de atendimento | 🟡 resumo na home | `/atendimentos/ao-publico` |
| `/orientacao-a-distancia` | **Formulário de pedido de preces** | ❌ | `/atendimentos/a-distancia` |
| `/terapias` | Vazia, agrupa o menu | ❌ | `/terapias` |
| `/cerm` (Passe Magnético) | Texto completo | ❌ | `/terapias/passe-magnetico` |
| `/copia-passe-magnetico` (Palestra Pública) | Só título | ❌ | `/terapias/palestra-publica` |
| `/core` (Desobsessão, CTP) | Só título | ❌ | `/terapias/desobsessao` |
| `/cete` (Corrente de Cura, CME) | Só título | ❌ | `/terapias/corrente-de-cura` |
| `/cele` (Orientação Espiritual) | Só título | ❌ | `/terapias/orientacao-espiritual` |

### Projetos sociais

| Página do site | Conteúdo lá | Aqui | Rota proposta |
| --- | --- | --- | --- |
| `/assistencia-social` | Vazia, agrupa o menu | 🟡 bloco na home | `/projetos-sociais` |
| `/voluntarios` (Mocidade) | Galeria e frase | ❌ | `/mocidade` |
| `/social` (Recanto dos Idosos) | Texto completo do programa | ❌ | `/recanto-dos-idosos` |
| `/registros-sociais` (Sopa Fraterna) | Galeria | ❌ | `/projetos-sociais#sopa-fraterna` |
| `/copia-sopa-fraterna` (Cesta Básica) | Galeria e frase | ❌ | `/projetos-sociais#cesta-basica` |
| `/copia-cesta-basica` (Natal sem Fome) | Galeria e frase; as fotos não carregaram na visita | ❌ | `/projetos-sociais#natal-sem-fome` |
| `/projeto-escola-tecnica` (Mãezinha Feliz) | Só título, fora do menu | ❌ | `/projetos-sociais#maezinha-feliz` |
| PDF "Programas Sociais" (42 páginas) | Público, números do ano e fotos por projeto; **inclui a Campanha do Frio, que não tem página** | ❌ | download, e texto usado nas páginas acima |
| `/copia-diretoria` (Como Ajudar) | Conta bancária e PIX | ❌ o botão "Quero contribuir" leva ao rodapé | `/como-ajudar` |

### Escolas

| Página do site | Conteúdo lá | Aqui | Rota proposta |
| --- | --- | --- | --- |
| `/escolas` | Vazia, agrupa o menu | 🟡 card na home | `/escolas` |
| `/ceveh` (EPOM) | Texto completo, EPOM I e II | ❌ | `/escolas/epom` |
| `/cba` (MELC) | Regulamento com 40 artigos | ❌ | `/escolas/melc` |
| `/evangelizacao-infantil` (ETECJ) | Um parágrafo | ❌ | `/escolas/etecj` |
| `/copia-maezinha-feliz` (Escola Infantil) | Só título; a home anuncia escola pública de 4 e 5 anos | ❌ | `/escolas/escola-infantil` |

`/copia-seara-crista` (GEPE), `/feay` (SCOI), `/cec-sap` (FEEU) e `/auta-de-souza` (Seara Cristã) estão vazias e fora do menu. Não trazer.

### Contato

| Página do site | Conteúdo lá | Aqui | Rota proposta |
| --- | --- | --- | --- |
| `/contato` | **Formulário de mensagem** e mapa | ❌ | `/contato` |
| `/como-chegar` | Mapa do Google | ❌ | `/contato#mapa` |
| `/endereco` | Endereço da sede | ✅ rodapé | `/contato` |
| `/telefones-e-mails` | WhatsApp e e-mail | 🟡 falta o e-mail | `/contato` |

### Blog, notícias e recursos gerais

| Item | Conteúdo lá | Aqui |
| --- | --- | --- |
| `/blog` | 3 posts, categorias, tags, busca e RSS. Só "Alma, Princípio Vital e Fluido Vital" é real; os outros 2 são exemplos do Wix | ❌ |
| `/destaques` (Notícias) | Carrossel de cartazes de eventos | ❌ |
| Mensagens na home | Frases de Chico Xavier e Allan Kardec | ❌ |
| Aviso na home | "Estamos em recesso, retorno em Fev2026" | ❌ |
| Eventos na home | Missa, batizados e casamentos, desenvolvimento mediúnico, orientação | 🟡 faltam batizados e casamentos, orientação e a escola |
| Chat | Janela "Precisa de ajuda?" | 🟡 há link do WhatsApp |
| Menu | Submenus em todas as páginas | 🟡 âncoras; no celular só aparece "Agenda" |

## Plano de execução

Cada fase termina em algo publicável e pode ser um PR próprio. As fases 1 a 3 só dependem deste repositório.

### Fase 1: estrutura do site público ✅

1. Grupo de rotas `src/app/(site)/` com cabeçalho e rodapé comuns, sem mudar a URL da home.
2. Menu com submenus no desktop, menu completo no celular e **Login** à direita.
3. Dados oficiais em `src/modules/site/data/casa.ts`.
4. Todas as rotas do menu criadas com a tela "em desenvolvimento", que a fase 2 substitui pelo conteúdo.
5. Avisos com período de exibição em `src/modules/site/data/avisos.ts`.
6. `sitemap.ts`, `robots.ts` e página 404. Páginas em desenvolvimento ficam fora do Google.

**Pronto quando:** nenhum item do menu leva a erro e tudo funciona no desktop, no celular e pelo teclado.

### Fase 2: páginas de conteúdo ✅

1. `/a-casa`: missão, histórico, diretoria e resumo do estatuto, com link para o texto completo.
2. Atendimentos, terapias e escolas: publicar os textos que existem. As demais continuam "em desenvolvimento".
3. `/projetos-sociais`: Cesta Básica, Sopa Fraterna, Natal sem Fome, Campanha do Frio e Mãezinha Feliz, com texto e números do PDF.
4. `/mocidade` e `/recanto-dos-idosos`.
5. `/como-ajudar`, com botão de copiar o PIX e os dados bancários.
6. `/contato`, com mapa, rota e e-mail.
7. Home: completar os eventos e incluir as mensagens.

**Pronto quando:** todo texto que existe no site atual está publicado aqui.

### Fase 3: galerias e notícias ✅

1. Galerias de Mocidade, Sopa Fraterna, Cesta Básica e Natal sem Fome, com arquivos em `public/` e `next/image`.
2. Notícias a partir de arquivos em `conteudo/noticias`: lista e página de cada notícia. O blog saiu do plano em 29/12/2026.

**Pronto quando:** dá para publicar uma notícia ou cartaz adicionando um arquivo.

As fotos vieram do PDF "Programas Sociais". As das galerias do Wix ficam em um widget de terceiros, com marca d'água; pedir os originais à casa.

### Fase 4: formulários 🟡 falta configurar o e-mail

| Formulário | Página | Endpoint no backend (público, sem login) |
| --- | --- | --- |
| Pedido de preces | `/atendimentos/a-distancia` | `POST /pedidos-prece` |
| Contato | `/contato` | `POST /contatos` |

1. O site valida com `zod` e repassa ao backend, que valida de novo e envia para celuzdocaminho.celc@gmail.com. Nada é gravado no banco.
2. Limite por hora: 5 envios por IP e 60 no total.
3. No pedido de preces, só nome e motivo são obrigatórios, e a autorização de uso dos dados é exigida.
4. Se o envio falha, a pessoa vê o erro e o link do WhatsApp.
5. Política em `/privacidade` e botão flutuante de WhatsApp em todas as páginas públicas.

**Falta:** criar uma senha de app na conta Gmail que vai enviar, preencher `MAIL_USERNAME` e `MAIL_PASSWORD` no `.env` do backend e publicar o backend antes do site.

**Pronto quando:** um envio de teste chega à caixa de e-mail da casa.

### Fase 5: troca do domínio 🟡 falta publicar e apontar

1. ✅ URLs antigas redirecionadas em `src/redirecionamentos.ts`. Todas as do sitemap antigo foram testadas.
2. ✅ Mídias da casa que estavam no Wix copiadas para `midias-wix/`, fora do Git. **As fotos das galerias não estão lá:** ficam em um serviço externo e precisam ser baixadas pelo painel do Wix.
3. ✅ Links e telas no celular conferidos localmente.

**Falta, nesta ordem:**

1. Guardar `midias-wix/` em outro lugar e baixar as fotos das galerias pelo painel do Wix.
2. Publicar backend e site no servidor.
3. Ativar **HTTPS** antes de divulgar: hoje o `docker-compose` publica o site só na porta 80, e os formulários e o login levam dados pessoais.
4. Repetir o teste dos formulários no ar.
5. Apontar o domínio para o servidor novo e, só depois de tudo conferido, cancelar o plano do Wix.

**Pronto quando:** nenhuma URL do sitemap antigo termina em 404 em celc.org.br.

## O que a casa precisa confirmar

- Texto da política de privacidade (`/privacidade`): quem lê os pedidos e por quanto tempo as mensagens ficam guardadas.
- O Recanto dos Idosos informa domingo, das 14h às 17h. Manter ou ajustar para 15h às 17h?
- Diretoria atual e data do próximo recesso.
- Textos de Palestra Pública, Desobsessão, Corrente de Cura, Orientação Espiritual, Mãezinha Feliz e Escola Infantil.
- Fotos originais e autorização de uso de imagem, sobretudo de crianças e famílias assistidas.

## Limites deste levantamento

- O PDF foi visto em miniatura; textos e números precisam ser transcritos do arquivo original.
