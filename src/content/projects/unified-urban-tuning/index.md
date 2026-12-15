---
title:
  en: "Unified Urban Tuning: Co-Enhancing Satellite and Street View Reasoning with a Progressive Tuning Framework"
short: UUT
theme: foundation
type: paper
year: 2026
date: 2026-06
venue: CVPR 2026 Findings
authors: Yong Li, Weiyu Zhang, Ling Dai, Jian Yang, Dacheng Yin, Sirun Li, Jing Lyu, Fengyun Rao, Fan Zhang
members: [yong-li, ling-dai, sirun-li, fan-zhang]
summary:
  en: >-
    To bridge the modality gap and geographic bias preventing vision-language models from jointly reasoning over satellite and street view imagery, this paper proposes Unified Urban Tuning (UUT), a progressive post-training framework. UUT first applies aligned remote-sensing and street-view supervised fine-tuning to establish coherent cross-view semantics, then uses reinforcement learning with verifiable geographic rewards to strengthen reasoning robustness and reduce spatial bias. Evaluations across cross-view, cross-city, and multi-task benchmarks show substantial improvements, advancing geographically robust urban spatial intelligence.
  zh: >-
    为弥合阻碍视觉语言模型协同推理卫星与街景影像的模态鸿沟与地理偏差，本文提出渐进式后训练框架统一城市微调（UUT）。UUT 首先通过遥感与街景对齐的监督微调构建一致的跨视角语义表征，随后在强化学习阶段引入可验证的地理奖励以增强推理鲁棒性并缓解空间偏差。在跨视角、跨城市及多任务基准上的评测表明，该方法带来显著性能提升，推动了具备地理鲁棒性的城市空间智能发展。
cover: ./cover.png
coverAlt:
  en: "Figure 2 from the paper: the two-stage UUT framework, supervised fine-tuning followed by reinforcement learning with urban verifiable rewards."
  zh: "论文图 2：UUT 两阶段框架，先监督微调，再用城市可验证奖励进行强化学习。"
links:
  paper: https://doi.org/10.1109/CVPRF71909.2026.00605
  code: https://github.com/yonglleee/uut
featured: false
---
