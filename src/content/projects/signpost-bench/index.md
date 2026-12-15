---
title:
  en: "SIGNPOST-Bench: Benchmarking Text-Vision Conflict Resolution in Multimodal Large Language Models"
short: SIGNPOST-Bench
theme: foundation
type: paper
year: 2026
date: 2026-08-04
venue: arXiv
authors: Sirun Li, Minghao Liu, Ling Dai, Yong Li, Haoxin Lyu, Junting Zhou, Fan Zhang
members: [sirun-li, ling-dai, yong-li, fan-zhang]
summary:
  en: >-
    To examine how multimodal large language models (MLLMs) resolve conflicting visual and textual cues, this study introduces SIGNPOST-Bench, a counterfactual benchmark containing 5,111 groups and 25,555 image variants across four datasets via localized scene-text interventions. Evaluating 20 MLLMs from seven providers shows adversarial text increases median localization error 4.8-fold, from 282 km to 1,347 km, with 6.5–20.1% of geocodable predictions lying within 50 km of injected targets. All models shift toward adversarial targets, establishing visual geolocation as a continuous diagnostic for multimodal conflict resolution.
  zh: >-
    为探究多模态大语言模型（MLLMs）如何仲裁视觉与文本线索冲突，本研究提出了反事实评测基准SIGNPOST-Bench，通过局部场景文本干预基于四个数据集构建了5,111组共25,555张图像变体。对来自七家提供商的20个MLLMs的评测表明，对抗性文本使定位误差中位数从282公里增至1,347公里（增长4.8倍），且6.5%至20.1%的可地理编码预测落入植入目标50公里范围内。所有受测模型均向对抗性目标偏移，从而将视觉地理定位确立为衡量多模态冲突消解能力的连续诊断框架。
cover: ./cover.png
coverAlt:
  en: "Figure 1 from the paper: SIGNPOST-Bench overview with the counterfactual quintuplet, evaluation and diagnostic metrics."
  zh: 论文图 1：SIGNPOST-Bench 概览，包括反事实五元组、评测方式和诊断指标。
links:
  arxiv: https://arxiv.org/abs/2608.04244
  code: https://github.com/inorganicwriter/SIGNPOST-Bench
  dataset: https://huggingface.co/datasets/inorganicwriter/SIGNPOST-Bench
featured: false
---
