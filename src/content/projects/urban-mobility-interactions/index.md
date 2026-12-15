---
title:
  en: "Inferring Urban Mobility Interactions from Aggregated Dynamics"
short: ODIN
theme: mobility
type: paper
year: 2026
date: 2026-09-07
venue: arXiv preprint
authors: Yi Wang, Jing Li, Jinliang Deng, Zhenghong Wang, Yizhi Zhang, Fan Zhang, Ivor W. Tsang, Yu Liu
members: [yi-wang, fan-zhang]
summary:
  en: >-
    This work shows that future origin-destination (OD) flows can be inferred from area-level aggregated
    counts alone, without tracking individuals. An uncertainty-aware, physics-informed framework tested on
    twelve mobility datasets from US and Chinese cities reaches accuracy comparable to models that use
    historical OD matrices as input, and its probabilistic modelling corrects the underestimation of sparse,
    high-value corridors.
  zh: >-
    该工作表明，仅凭城市已有的区域级聚合人数统计，无需追踪个体轨迹，也能推断未来的 OD（起讫点）流量。
    作者提出一个考虑不确定性的物理约束框架，在美国和中国城市的 12 个出行数据集上，其精度可与以历史 OD 矩阵为输入的模型相当，
    概率建模还纠正了对稀疏但重要通道流量的系统性低估。
cover: ./cover.jpg
coverAlt:
  en: "Figure 1 from the paper: the ODIN framework, combining spatio-temporal transformer blocks with a temporal resolved gravity model and a disentangled Gaussian mixture model to predict OD flows from inflow/outflow."
  zh: 论文图 1：ODIN 框架，结合时空 Transformer、时间分辨重力模型和解耦高斯混合模型，由流入/流出量预测 OD 流量。
links:
  arxiv: https://arxiv.org/abs/2609.07349
featured: false
---
