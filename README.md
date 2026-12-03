# CGF 3D — Landing Page Corporativa

Landing page de vendas com catálogo de produtos impressos em 3D e pedido via WhatsApp.  
Stack: **HTML5, CSS3 e JavaScript puro** — sem frameworks, sem bibliotecas, sem CDNs.  
Fontes self-hosted (Saira + Inter, .woff2, latin + latin-ext).

> Produto da CGF 3D — Peças e objetos impressos em 3D, prontos ou sob encomenda.  
> Produção em Jundiaí, SP. Envio para todo o Brasil. Atendimento exclusivamente pelo WhatsApp.

---

## Estrutura do projeto

```
cgf3d-landing/
├── index.html                # Página única (SPA estática sem framework)
├── README.md                 # Este arquivo
├── SECURITY.md               # Política de segurança e relato de vulnerabilidades
├── robots.txt                # Diretrizes para crawlers
├── sitemap.xml               # Mapa do site para SEO
├── netlify.toml              # Headers de segurança e cache (Netlify)
├── .htaccess                 # Headers de segurança (Apache)
├── .gitignore                # Arquivos ignorados pelo Git
├── css/
│   └── styles.css            # Design system com variáveis CSS em :root
├── js/
│   ├── products.js           # Catálogo, configurações e dados de produtos
│   └── script.js             # Lógica: filtros, carrinho, WhatsApp, formulários
├── img/
│   ├── logo-dark.jpeg        # Logo fundo escuro (cópia de logos/logo_1.jpeg)
│   ├── logo-light.jpeg       # Logo fundo branco (cópia de logos/logo_2.jpeg)
│   └── [placeholders]        # Placeholders SVG para galeria e bastidores
├── fonts/
│   ├── saira-latin.woff2
│   ├── saira-latin-ext.woff2
│   ├── inter-latin.woff2
│   └── inter-latin-ext.woff2
└── logos/                    # Originais (mantidos intocados — não versionar alterações)
```

---

## Começando

### Pré-requisitos

Apenas um servidor estático. Não há dependências de build, Node.js nem npm obrigatórios.

### Execução local (desenvolvimento)

```bash
# Com Python 3
python3 -m http.server 8000

# Com Node.js (serve, http-server ou similar)
npx serve .

# Com PHP
php -S localhost:8000
```

Abra `http://localhost:8000/` no navegador.

### Deploy

Qualquer provedor de hospedagem estática funciona:

| Provedor | Arquivo de config já incluído |
|----------|------------------------------|
| Netlify | `netlify.toml` |
| Apache | `.htaccess` |
| GitHub Pages | Meta tags de segurança no `index.html` |
| Vercel | Adicionar `vercel.json` com os mesmos headers |

**CNAME:** aponte seu domínio (ex.: `cgf3d.com.br`) para o provedor escolhido.  
**HTTPS:** obrigatório em produção. O HSTS está configurado para domínios em HTTPS.

---

## Como editar o catálogo

Tudo fica em `js/products.js`, dentro de `window.CGF_DATA`.

### Adicionar/editar um produto

```js
{
  id: 'novo-produto',
  name: 'Nome do Produto',
  category: 'decoracao',     // id da categoria existente
  price: null,               // null => "Sob consulta"
  image: null,               // caminho da imagem ou null => placeholder SVG
  alt: 'Descrição para acessibilidade',
  badge: 'Novo',             // texto real e verificável ou null
  options: {
    material: [ ... ],
    size: [ ... ],
    color: [ ... ]
  }
}
```

- `price: null` exibe "Sob consulta" no card.
- `image: null` exibe um placeholder ilustrativo até a foto real estar pronta.
- `badge` use apenas textos reais (ex.: "Sob encomenda", "Novo"). Nunca invente "mais vendido".

### Configurações (`settings`)

```js
settings: {
  whatsapp: '5511916375992',
  weeklySlots: null,         // escassez honesta: null desativa o contador
  maxPrintSize: '{{DEFINIR}}',
  leadTime: '{{DEFINIR}}',
  payment: 'Combine pelo WhatsApp',
  exchange: 'Combine pelo WhatsApp'
}
```

**Antes de ir para produção com clientes reais**, preencha `maxPrintSize`, `leadTime`, `payment` e `exchange` com os dados oficiais da empresa. Nunca invente prazos, preços ou políticas.

---

## Segurança

Consulte `SECURITY.md` para a política de segurança, cabeçalhos implementados e canal de relato de vulnerabilidades.

Principais pontos:
- CSP restrita, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`
- Sanitização de saída com `esc()` em todo conteúdo injetado no DOM
- Nenhum `eval()`, `innerHTML` com dados brutos ou `document.write()`
- Links WhatsApp com `encodeURIComponent` e `rel="noopener"`

---

## Acessibilidade

- Um único `<h1>`, hierarquia h2/h3
- Skip link ("Pular para o conteúdo")
- `aria-label` em botões de ícone e controles
- Foco visível em navegação por teclado
- `prefers-reduced-motion` respeitado
- Contraste de cores conforme WCAG AA

---

## SEO

- Meta description, Open Graph, Twitter cards, canonical
- JSON-LD `Organization` válido
- `sitemap.xml` e `robots.txt` incluídos

---

## Versionamento

Este repositório usa um único commit "first commit" como base limpa para a versão corporativa.  
Não altere a pasta `logos/` — os originais ficam intactos como referência.

---

## Licença

Propriedade da CGF 3D. Uso restrito à empresa e seus clientes.
