---
title:
  en: "SIGNPOST-Bench: Benchmarking Text-Vision Conflict Resolution in Multimodal Large Language Models"
short: SIGNPOST-Bench
theme: foundation
type: paper
year: 2026
date: 2026-08-04
venue: arXiv preprint
authors: Sirun Li, Minghao Liu, Ling Dai, Yong Li, Haoxin Lyu, Junting Zhou, Fan Zhang
members: [sirun-li, ling-dai, yong-li, fan-zhang]
summary:
  en: >-
    SIGNPOST-Bench tests how multimodal LLMs handle scene text that conflicts with what an image shows, using image
    geolocation as the probe. Each image is edited into Original, Blank, Similar, Random and Adversarial versions,
    giving 25,555 variants across 5,111 groups. Over 20 models, adversarial text raises the median localization error
    from 282 km to 1,347 km.
  zh: >-
    SIGNPOST-Bench 以图像地理定位为切入点，测试多模态大模型在场景文字与画面内容冲突时如何取舍。
    每张图像被编辑为原图、去字、相似、随机和对抗五个版本，共 5,111 组、25,555 张图像。
    在 20 个模型上，对抗文字使定位误差中位数从 282 km 升至 1,347 km。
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
