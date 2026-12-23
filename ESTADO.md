# Estado do projeto: NefroClinic

> Arquivo de retomada. Numa conversa nova com o Claude, diga "continua o NefroClinic" e peça para ler este arquivo primeiro. Atualizar ao fim de cada sessão de trabalho.

**Última atualização:** 17/12/2026, cache `nefroclinic-v29`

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
- Mapa do rim (aba Mapa), em 8 níveis: Rim, Córtex, Glomérulo, Justaglomerular, Barreira, Medula (seis ilustrações com 38 pontos tocáveis), Néfron (esquema SVG por segmento) e Simulador.
- Mecanismos animados (7): furosemida, tiazídico, ENaC (espironolactona/amilorida), iSGLT2, acetazolamida, tolvaptana e acidificação urinária/ATR (célula intercalada). Os seis rodam sobre a célula real (cel-prox.jpg, cel-tal.jpg, cel-cd.jpg), com os transportadores alinhados às membranas apical e basolateral.
- Tema laranja e ícone de rim.

## Decisões tomadas
- Dados dos pacientes só no aparelho, com lixeira de 7 dias e backup por exportar/importar.
- Imagens do mapa (rim.jpg, glomerulo.jpg, barreira.jpg): geradas pelo usuário no Gemini a partir de prompts escritos pelo Claude, conferidas pelo Claude e recortadas para o app. Mesmo fluxo para imagens novas.
- Níveis néfron e célula são desenhados em código (SVG), porque precisam ser tocáveis e animados.
- Simulador v3 (dez/2026): duas abas. **Agora (24 h)**: sódio e diuréticos, com a queda de TFG separada em "hemodinâmica esperada" (iECA/BRA, iSGLT2, finerenona — protetora e reversível) e "hipoperfusão" (AINE, tripla ameaça). **Anos (progressão)**: albuminúria, diabetes e PA definem o declínio basal; os quatro pilares mudam o slope e a curva mostra o dip inicial e o cruzamento. Cada fármaco tem dose, e a dose-resposta da furosemida usa ED50 que sobe quando a TFG cai (resistência na DRC).

## Revisão de dez/2026 (versão 5.0)

Avaliação crítica do app "como nefrologista" e as nove etapas que saíram dela.

- **Aba DRC** (nova): `CALCS4.nefro` é o checklist de nefroproteção — cruza TFG, albuminúria, diabetes, IC, K, PA e idade e devolve um cartão por pilar, verde/amarelo/vermelho, com a dose da finerenona pelo potássio. `DRCREF` traz potássio sem perder o RASi, anemia, DMO, acidose e encaminhamento.
- **Proteinúria**: `pcr2acr()` implementa Sumida 2020; `toACR(val,um)` aceita RAC, PCR, proteinúria de 24 h e albuminúria de 24 h. `UMED` é a lista de medidas. O estadiamento e o conversor usam os dois.
- **`CALCS2.resg`**: resgate da hipercorreção do sódio (SG 5% pela Adrogué-Madias invertida + desmopressina).
- **`PROTO`** (aba Guias): contraste, rabdomiólise, hepatorrenal, cardiorrenal.
- **`CALCS5.perit` + `PERITREF`**: doses intraperitoneais da ISPD 2022, calculadas pelo peso, modalidade, esquema e volume da bolsa.
- **`CALCS6.niv`**: dose de partida de vancomicina e aminoglicosídeo.
- **Paciente único**: `PAC` + `PMAP` (mapa calculadora→campo do paciente) + `pacHTML()`. Os campos vêm preenchidos; só grava o que o usuário digitou (`calcRun(d,grava)`), para não salvar o padrão dos seletores ao abrir um cartão.
- **`REV` + `SEMREV` + `revPaint()`**: procedência por cartão. **Regra que não se quebra:** só carimba "conferido" no que foi de fato conferido contra a fonte — com a fonte aberta, não de memória nem por leitura do próprio texto do app. Ao revisar um cartão de `SEMREV`, mover para `REV` com fonte e data. Carimbar data em cartão não revisado é procedência falsa. Em dez/2026 `SEMREV` ficou vazio: os 35 cartões foram conferidos.
- **`NAVOK`**: a barra de baixo tem seis abas; o Mapa saiu dela e virou `ESTUDO`, um cartão no fim da aba Guias (`irEstudo()`).

### Conferência de dez/2026 — o que estava errado
Os 19 cartões pendentes foram conferidos contra a fonte. Correções que mudaram comportamento:
- **Alcalose metabólica** usava tolerância ±2 em vez de ±5: chamava de distúrbio misto o que era compensação adequada.
- **Delta/delta** rodava em alcalose respiratória, onde não tem significado. Agora só em acidose metabólica primária.
- **FEUreia** acima de 50% era rotulada "sugere NTA"; pessoas saudáveis já ficam entre 50 e 65%.
- **Taxa de UF**: risco é gradual e começa antes de 10 mL/kg/h; passou a mostrar também a taxa absoluta (>1.000 mL/h).
- **Banho de K**: a recomendação virou evitar abaixo de 2, não só 0–1.
- **CMV D+/R−**: 6 meses de valganciclovir, não 3–6; e entrou aciclovir para D−/R−, que ficava descoberto.
- **Fósforo do dialítico**: KDIGO 2017 não fixa mais faixa-alvo.
- **Cilindro leucocitário**: aparece em menos de 15% das NIA — ausência não afasta.

### O que ficou de fora e vale fazer depois
- Nefrolitíase (investigação metabólica e prevenção), gestação e doença renal, biópsia renal (indicação, preparo e pós).
- Acesso vascular: disfunção de FAV, infecção de cateter e lock.
- Glomerulopatias que faltam: GESF, nefrite intersticial aguda, anti-MBG, microangiopatia trombótica, nefropatia diabética.

- Botão voltar do Android (dez/2026): o app empilha estados no histórico (`navPush` / `popstate`), então voltar fecha overlay, depois desfaz nível do mapa ou sub-aba do simulador, depois volta de aba, e só sai do app na raiz. O botão "‹ Voltar" dos overlays chama `history.back()` para não deixar entrada órfã.
- Sedimento urinário (aba Guias) refeito em dez/2026: 12 desenhos detalhados em grade de 2 colunas, cada um abre em tela cheia com descrição e pontos clínicos. Decisão: **não** usar imagem gerada por IA aqui — microscopia de sedimento não tem como ser conferida, e uma foto falsa ensina padrão errado com cara de verdade; desenho esquemático é honesto sobre o que é. Os SVG são gerados por script (work/sedi.py no histórico) e colados no index.html.
- Aba **Glomerulopatia** no simulador (dez/2026): cinco doenças prontas: nefrite lúpica classe III/IV, nefropatia por IgA, nefropatia membranosa, lesão mínima do adulto e vasculite ANCA com glomerulonefrite. Caso inicial ajustável (proteinúria e TFG), 6 esquemas (sem tratamento, só corticoide, corticoide+micofenolato, Euro-Lupus, +belimumabe, +voclosporina), curvas de proteinúria e TFG em 24 meses contra o não tratado, taxas de resposta dos ensaios, toxicidade por esquema, manutenção e seguimento. Fontes: KDIGO 2024 (nefrite lúpica), ALMS, Euro-Lupus, BLISS-LN, AURORA 1/2.
- **Molde para as próximas doenças** (objeto GLOM em index.html): cada doença é um registro com `caso` (texto do quadro inicial), `p0`/`g0` (valores iniciais padrão), `alvo` (definições de resposta completa, parcial e ausência), `esq` (lista de esquemas; cada um com `tau` = velocidade de queda da proteinúria em meses, `piso` = fração da proteinúria inicial onde estaciona, `crr12`/`crr24`/`rr6` = taxas dos ensaios, `gfrRec` = quanto da função se recupera, `d` = frase com o ensaio, `tox` = o que vigiar), `man` (manutenção), `vigiar` (seguimento) e `fonte`. Acrescentar uma doença nova é só acrescentar um registro: a tela, as curvas e os cálculos já servem.
- Campos opcionais do molde, criados para as doenças novas: `alvoP` (alvo de proteinúria do gráfico; 0,5 por padrão), `modo` ("rec" para doença inflamatória que recupera função, "slope" para doença que declina, onde cada esquema tem `slope` em mL/min por ano), `declN` (queda da TFG do não tratado) e `rot` (renomeia as três linhas de desfecho).
- Fontes por doença: lúpus (KDIGO 2024, ALMS, Euro-Lupus, BLISS-LN, AURORA), IgA (KDIGO 2025, PROTECT, NefIgArd, TESTING, DAPA-CKD), membranosa (KDIGO 2021, MENTOR), lesão mínima (KDIGO 2021 e séries do adulto), ANCA (KDIGO 2024, RAVE, ADVOCATE).
- Próximas doenças na fila: GESF, nefrite intersticial aguda, doença anti-MBG, microangiopatia trombótica e nefropatia diabética.
- Aba **Premissas** no simulador (7 blocos recolhidos): como o modelo trata o sódio, por que o balanço basal fecha em zero, dose/teto/resistência, a curva de 24 h, de onde vêm os números da aba Anos, por que os benefícios não se somam inteiros, e a lista do que o modelo NÃO faz. Feita para um nefrologista ler e apontar erro.
- Números do painel Anos: DAPA-CKD, EMPA-KIDNEY, FIDELIO-DKD, FLOW e KDIGO 2024. Benefícios combinados com desconto e teto de 3,2 mL/min/ano.
- Simulador v2: curva de 24 h com ingesta de sal, posologia do diurético, retenção pós-dose e realimentação de volume (a avidez sobe conforme o paciente perde líquido). A capacidade do coletor é calibrada para que, sem fármaco, a excreção iguale a ingesta — por isso o balanço basal fecha em zero e a FENa basal sobe sozinha quando a TFG cai.
- Simulador: modelo de balanço de massa (proximal e alça dependentes de carga; distal e coletor com capacidade limitada), calibrado pelos tetos publicados de natriurese. Saída em mEq/h e mL/h, rotulada como capacidade no auge do bloqueio, nunca como diurese prevista do paciente.

## Ideias para o mapa (próximos passos)
- Mecanismo da hemodinâmica glomerular (AINE, iECA/BRA, iSGLT2 nas arteríolas), que precisa de um desenho próprio, não da célula.
- Mecanismos que faltam: NHE3, aldosterona e receptor mineralocorticoide, ADH e aquaporina no detalhe, anidrase carbônica na célula intercalada.
- No simulador: ingesta de sódio, volemia e tempo (curva de resposta ao longo das horas, com retenção pós-dose).

## Ideias em aberto
- Testar no rodízio de nefrologia em 2027, ao lado de um nefrologista.
- Juntar NefroClinic, SmartClinicAI e EmergêncIA num app só, com tela inicial para escolher.

## Como funciona o código
- `index.html`: o app inteiro.
- `sw.js`: offline com rede primeiro. Basta trocar o `index.html` para publicar.
