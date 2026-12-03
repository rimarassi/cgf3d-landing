# Política de Segurança — CGF 3D Landing Page

## Versões suportadas

| Versão | Status       |
|--------|--------------|
| 1.0.x  | ✅ Suportada |

## Relatando vulnerabilidades

Se você descobrir um problema de segurança, por **não** abra um issue público.  
Envie um e-mail para: **seguranca@cgf3d.com.br** (ou pelo WhatsApp: +55 11 91637-5992).

Inclua:
- Descrição da vulnerabilidade
- Passos para reproduzir
- Impacto potencial
- Sugestão de correção (opcional)

Responderemos em até 5 dias úteis.

## Cabeçalhos de segurança implementados

- `Content-Security-Policy` — restringe fontes de scripts, estilos, imagens, fontes e conexões
- `X-Content-Type-Options: nosniff` — evita MIME-sniffing
- `X-Frame-Options: DENY` — previne clickjacking
- `Referrer-Policy: strict-origin-when-cross-origin` — controla informações de referência
- `Permissions-Policy` — desativa geolocalização, microfone, câmera, pagamento e USB
- `Strict-Transport-Security (HSTS)` — força HTTPS em produção (via `netlify.toml` / `.htaccess`)

## Práticas de código

- Sanitização de saída com `esc()` antes de injetar no DOM (`innerHTML`)
- Nenhum `eval()`, `innerHTML` com dados brutos ou `document.write()`
- Links do WhatsApp usam `encodeURIComponent()`, `target="_blank"` e `rel="noopener"`
- Sem dados de cartão, CPF ou autenticação — o site é estático e não armazena dados dos usuários

## Hospedagem recomendada

- Netlify (suporta `netlify.toml` já incluído)
- Vercel (adicionar `vercel.json` com os mesmos headers)
- GitHub Pages (headers limitados; usar meta tags no HTML já incluídas)
- Qualquer servidor estático com suporte a `.htaccess` (Apache) ou headers personalizados
