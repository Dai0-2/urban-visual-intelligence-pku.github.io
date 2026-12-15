---
title:
  en: "Unified Urban Tuning: Co-Enhancing Satellite and Street View Reasoning with a Progressive Tuning Framework"
short: UUT
theme: fusion
type: paper
year: 2026
date: 2026-06
venue: CVPR 2026 Findings
authors: Yong Li, Weiyu Zhang, Ling Dai, Jian Yang, Dacheng Yin, Sirun Li, Jing Lyu, Fengyun Rao, Fan Zhang
members: [yong-li, ling-dai, sirun-li, fan-zhang]
summary:
  en: >-
    Unified Urban Tuning (UUT) is a progressive post-training strategy that lets one vision-language model reason over both
    satellite and street view images. A supervised fine-tuning stage aligns the two views, and a reinforcement learning stage
    with verifiable geographic rewards improves robustness and reduces bias toward overrepresented regions. UUT gives strong
    gains on cross-view, cross-city and multi-task benchmarks.
  zh: >-
    Unified Urban Tuning（UUT）是一种渐进式后训练策略，让同一个视觉语言模型同时理解卫星影像和街景图像。
    监督微调阶段对齐两种视角的语义，强化学习阶段用可验证的地理奖励提升推理稳健性，并减少模型对样本多的地区的偏向。
    UUT 在跨视角、跨城市和多任务基准上都有明显提升。
cover: ./cover.png
coverAlt:
  en: "Figure 2 from the paper: the two-stage UUT framework, supervised fine-tuning followed by reinforcement learning with urban verifiable rewards."
  zh: "论文图 2：UUT 两阶段框架，先监督微调，再用城市可验证奖励进行强化学习。"
links:
  paper: https://doi.org/10.1109/CVPRF71909.2026.00605
  code: https://github.com/yonglleee/uut
featured: false
---
