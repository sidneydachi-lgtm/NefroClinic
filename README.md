# NefroClinic

Nefrologia na prática, no bolso. App web instalável (PWA) que funciona offline.

## Abas

Renal · Doses · Distúrbios · **DRC ambulatorial** · Diálise · Guias (com o Mapa do rim em Estudo).

## O que tem
- **Renal:** TFG CKD-EPI 2021 (creatinina e creatinina + cistatina C), Cockcroft-Gault, estadiamento da DRC com o mapa KDIGO e as condutas, estadiamento da IRA, FENa/FEUreia, indicações de diálise de urgência (AEIOU).
- **Doses:** ajuste de ~40 medicamentos pela TFG/ClCr, hemodiálise, diálise peritoneal e CRRT, com busca e destaque da faixa.
- **Distúrbios:** interpretação da gasometria (compensação, ânion gap, delta/delta), gap osmolar, fluxograma de hiponatremia, Adrogué-Madias, déficit de água livre, protocolo de hipercalemia, cálcio corrigido.
- **Diálise:** cadastro dos pacientes crônicos com exames mensais, alertas de meta KDIGO e gráfico de tendência; Kt/V e URR, taxa de UF, dose de CRRT e acúmulo de citrato; metas e prescrição de referência.
- **Mapa do rim:** oito níveis de zoom — rim em corte, córtex, glomérulo, aparelho justaglomerular, barreira de filtração e medula (ilustrações com 38 pontos tocáveis), esquema do néfron segmento a segmento (canais, fármacos e doenças de cada um) e simulador. Sete mecanismos animados passo a passo, sobre a célula real: furosemida, tiazídico, espironolactona e amilorida, iSGLT2, acetazolamida, tolvaptana e acidificação urinária com as ATR.
- **Simulador do néfron (duas abas):** em *Agora (24 h)*, ajuste a TFG, marque vários fármacos e uma doença de base e veja onde o sódio é reabsorvido, a FENa, a capacidade de excreção, o risco de potássio e a leitura do caso. Modelo de balanço de massa calibrado pelas frações publicadas de reabsorção (proximal 65%, alça 25%, distal 5%, coletor 2–3%) e pelos tetos de natriurese de cada classe (alça 20–25%, tiazídico ~5%, poupadores 2–3%), incluindo o fenômeno de freio e o bloqueio sequencial do néfron. Tem a curva das 24 horas (sal da dieta, posologia, retenção pós-dose, balanço de sódio e variação de peso) e cada fármaco tem dose, com a dose-resposta da furosemida perdendo força conforme a TFG cai. Em *Anos (progressão)*, albuminúria, diabetes e PA definem o declínio, e os quatro pilares (iECA/BRA, iSGLT2, finerenona, GLP-1) mudam a curva de TFG dos próximos 10 anos: dá para ver a queda inicial esperada, o cruzamento das curvas e quantos anos se ganha até a diálise. Números de DAPA-CKD, EMPA-KIDNEY, FIDELIO-DKD, FLOW e KDIGO 2024. Em *Glomerulopatia*, escolha entre nefrite lúpica III/IV, nefropatia por IgA, membranosa, lesão mínima e vasculite ANCA, escolha o esquema e veja a proteinúria e a TFG ao longo de 24 meses contra o não tratado, com as taxas de resposta dos ensaios. A aba *Premissas* abre tudo o que está por trás dos cálculos, incluindo a lista do que o modelo não faz.
- **Guias:** síndrome nefrítica × nefrótica, sedimento urinário com 12 desenhos detalhados e tocáveis, transplante renal (tacrolimo, interações, profilaxias).

Os dados dos pacientes ficam só no aparelho (localStorage). Exclusões vão para uma lixeira por 7 dias. Para backup, use Exportar/Importar.

## Instalar no celular
1. No GitHub: **Settings → Pages → Branch: `main` / `(root)` → Save**.
2. Abra `https://sidneydachi-lgtm.github.io/NefroClinic/` no celular.
3. Android (Chrome): menu ⋮ → **Instalar app**. iPhone (Safari): Compartilhar → **Adicionar à Tela de Início**.

## Aviso
Ferramenta de apoio. Não substitui o julgamento clínico, a bula nem os protocolos da instituição.
