---
title:
  en: "Inferring Urban Mobility Interactions from Aggregated Dynamics"
short: ODIN
theme: mobility
type: paper
year: 2026
date: 2026-09-07
venue: arXiv
authors: Yi Wang, Jing Li, Jinliang Deng, Zhenghong Wang, Yizhi Zhang, Fan Zhang, Ivor W. Tsang, Yu Liu
members: [yi-wang, fan-zhang]
summary:
  en: >-
    To infer directional urban mobility flows without continuous individual-level tracking, this study demonstrates that aggregated area-level counts retain sufficient signal to reconstruct evolving origin–destination (OD) matrices. Using an uncertainty-aware, physics-informed framework evaluated across twelve mobility datasets from cities in the United States and China, the method predicts future OD flows solely from aggregated counts with accuracy comparable to models using historical OD inputs. Probabilistic modeling mitigates underestimation of sparse high-value corridors, while generation-before-assignment architectures better preserve spatial heterogeneity, enabling lower-exposure, deployable urban intelligence.
  zh: >-
    为在不依赖持续个体追踪的前提下推断城市定向出行流，本研究表明仅凭区域聚合计数即可保留足够信息以重构动态演化的起讫点（OD）矩阵。研究提出了一种不确定性感知的物理信息融合框架，并在中美城市共12个出行数据集上验证，仅利用聚合计数便实现了与输入历史OD矩阵模型相当的未来OD流预测精度。概率建模有效缓解了稀疏高值走廊的系统性低估，而“先生成后分配”架构更好地保留了空间异质性，为低隐私暴露、可部署的城市智能提供了新路径。
cover: ./cover.jpg
coverAlt:
  en: "Figure 1 from the paper: the ODIN framework, combining spatio-temporal transformer blocks with a temporal resolved gravity model and a disentangled Gaussian mixture model to predict OD flows from inflow/outflow."
  zh: 论文图 1：ODIN 框架，结合时空 Transformer、时间分辨重力模型和解耦高斯混合模型，由流入/流出量预测 OD 流量。
links:
  arxiv: https://arxiv.org/abs/2609.07349
featured: false
---
