---
title:
  en: "Towards Interpretable Geo-localization: a Concept-Aware Global Image-GPS Alignment Framework"
short: Concept-aware geoloc.
theme: geoagent
type: paper
year: 2025
date: 2025-09-02
venue: arXiv
authors: Furong Jia, Lanxin Liu, Ce Hou, Fan Zhang, Xinyan Liu, Yu Liu
members: [furong-jia, ce-hou, fan-zhang]
summary:
  en: >-
    While contrastive models such as GeoCLIP advance worldwide image geo-localization, their decision-making processes remain largely opaque. To bridge this gap, this study introduces the first interpretable geo-localization framework by incorporating a Concept-Aware Alignment Module that jointly projects image and GPS embeddings onto a shared bank of geographic concepts and optimizes a concept-level alignment loss. Extensive experiments show that the framework surpasses GeoCLIP in geo-localization accuracy and improves performance across diverse geospatial prediction tasks while yielding semantically transparent geographic insights.
  zh: >-
    尽管GeoCLIP等对比学习模型显著推动了全球图像地理定位的发展，但其决策过程仍缺乏可解释性。为此，本研究首次将可解释性引入地理定位任务，提出一种概念感知对齐模块，将图像与GPS位置嵌入联合映射至共享地理概念库并最小化概念级对齐损失。大量实验表明，该框架不仅在地理定位精度上超越GeoCLIP，还提升了多项地理空间预测任务的性能，同时揭示了更具语义透明度的地理决策依据。
cover: ./cover.jpg
coverAlt:
  en: "Figure 2 from the paper: the framework, with location and CLIP image encoders, the Concept-Aware Alignment Module, concept set generation and GPS-gallery inference."
  zh: 论文图 2：整体框架，包括位置编码器与 CLIP 图像编码器、概念感知对齐模块、概念集构建以及基于 GPS 库的推理。
links:
  arxiv: https://arxiv.org/abs/2509.01910
featured: false
---
