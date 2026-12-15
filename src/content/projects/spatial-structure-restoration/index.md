---
title:
  en: "How does spatial structure affect psychological restoration? A method based on graph neural networks and street view imagery"
short: Restoration quality
theme: perception
type: paper
year: 2024
date: 2024-08-01
venue: Landscape and Urban Planning
authors: Haoran Ma, Yan Zhang, Pengyuan Liu, Fan Zhang, Pengyu Zhu
members: [fan-zhang]
summary:
  en: >-
    Guided by Attention Restoration Theory, this study proposes a spatially dependent graph neural network (GNN) framework to investigate how spatial structure—defined by positional relationships among scene entities—affects psychological restoration at the urban scale. Street-level graphs built from sequential street view images capture local spatial structure, while a city-level non-Euclidean road-topology graph embeds perceptual, spatial, and socioeconomic features to estimate restoration quality. The model outperforms traditional methods (Acc = 0.735, F1 = 0.732), revealing that spatial structure significantly impacts restoration and varies across equally restorative spaces.
  zh: >-
    在注意力恢复理论（ART）指导下，本研究提出一种空间依赖图神经网络（GNN）框架，用于在城市尺度上探究由场景实体位置关系构成的空间结构如何影响心理恢复质量。该方法一方面利用道路连续街景图像构建街道级图以刻画局部空间结构，另一方面构建融入感知、空间与社会经济特征的城市级非欧几里得路网拓扑图以度量恢复质量。结果表明，该模型性能优于传统方法（准确率 = 0.735，F1 = 0.732），并揭示空间结构显著影响心理恢复质量，且相同恢复质量的空间可呈现截然不同的空间结构模式。
cover: ./cover.jpg
coverAlt:
  en: "Figure 1 from the paper: workflow from feature extraction and graph construction to GNN-based restoration quality prediction."
  zh: 论文图 1：从特征提取、图构建到基于图神经网络预测恢复质量的整体流程。
links:
  paper: https://doi.org/10.1016/j.landurbplan.2024.105171
  arxiv: https://arxiv.org/abs/2311.17361
featured: false
---
