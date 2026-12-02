# Estado do projeto: NefroClinic

> Arquivo de retomada. Numa conversa nova com o Claude, diga "continua o NefroClinic" e peça para ler este arquivo primeiro. Atualizar ao fim de cada sessão de trabalho.

**Última atualização:** 02/12/2026, cache `nefroclinic-v7`

## O que é
Nefrologia na prática para o dia a dia do nefrologista. PWA de um arquivo só, funciona offline.

- **App:** https://sidneydachi-lgtm.github.io/NefroClinic/
- O README tem a lista completa de recursos.

## O que já está pronto
- Renal: TFG CKD-EPI 2021, Cockcroft-Gault, estadiamento KDIGO da DRC e da IRA, FENa/FEUreia, indicações de diálise de urgência.
- Doses: 75 medicamentos com ajuste por TFG/ClCr, HD, DP e CRRT. Doses conferidas em bulas e guias, com a fonte de cada medicamento.
- Distúrbios: gasometria, gap osmolar, hiponatremia (fluxograma, Adrogué-Madias), correção de Na com prescrição pronta, hipercalemia, cálcio corrigido.
- Diálise: cadastro de pacientes crônicos com exames mensais, alertas de meta e gráfico; Kt/V, URR, UF, CRRT e citrato.
- Guias: nefrítica × nefrótica, sedimento urinário, transplante renal.
- Fluxogramas interativos e botão "Pergunte ao Claude".
- Tema laranja e ícone de rim.

## Decisões tomadas
- Dados dos pacientes só no aparelho, com lixeira de 7 dias e backup por exportar/importar.

## Ideias em aberto
- Testar no rodízio de nefrologia em 2027, ao lado de um nefrologista.
- Juntar NefroClinic, SmartClinicAI e EmergêncIA num app só, com tela inicial para escolher.

## Como funciona o código
- `index.html`: o app inteiro.
- `sw.js`: offline com rede primeiro. Basta trocar o `index.html` para publicar.
