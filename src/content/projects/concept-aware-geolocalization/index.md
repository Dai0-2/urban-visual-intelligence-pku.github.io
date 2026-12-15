---
title:
  en: "Towards Interpretable Geo-localization: a Concept-Aware Global Image-GPS Alignment Framework"
short: Concept-aware geoloc.
theme: fusion
type: paper
year: 2025
date: 2025-09-02
venue: arXiv preprint
authors: Furong Jia, Lanxin Liu, Ce Hou, Fan Zhang, Xinyan Liu, Yu Liu
members: [furong-jia, ce-hou, fan-zhang]
summary:
  en: >-
    This work makes worldwide image geo-localization interpretable by adding a concept bottleneck. A
    Concept-Aware Alignment Module projects image and location embeddings onto a shared bank of geographic
    concepts such as climate, terrain and architecture. On Im2GPS3k it beats GeoCLIP at every distance
    threshold, for example 13.2% vs 10.8% accuracy at street level (1 km).
  zh: >-
    该工作在全球图像地理定位中引入概念瓶颈，使模型的判断可以解释。其概念感知对齐模块把图像和位置嵌入投影到
    气候、地形、建筑等共享的地理概念空间中进行对齐。在 Im2GPS3k 上，各距离阈值的精度均超过 GeoCLIP，
    例如街道级（1 公里）为 13.2%，GeoCLIP 为 10.8%。
cover: ./cover.jpg
coverAlt:
  en: "Figure 2 from the paper: the framework, with location and CLIP image encoders, the Concept-Aware Alignment Module, concept set generation and GPS-gallery inference."
  zh: 论文图 2：整体框架，包括位置编码器与 CLIP 图像编码器、概念感知对齐模块、概念集构建以及基于 GPS 库的推理。
links:
  arxiv: https://arxiv.org/abs/2509.01910
featured: false
---
