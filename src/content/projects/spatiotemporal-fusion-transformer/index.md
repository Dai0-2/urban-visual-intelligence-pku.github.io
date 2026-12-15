---
title:
  en: "Spatiotemporal Fusion Transformer for large-scale traffic forecasting"
short: STFT
theme: mobility
type: paper
year: 2024
date: 2024-02-05
venue: Information Fusion
authors: Zhenghong Wang, Yi Wang, Furong Jia, Fan Zhang, Nikita Klimenko, Leye Wang, Zhengbing He, Zhou Huang, Yu Liu
members: [yi-wang, furong-jia, fan-zhang]
summary:
  en: >-
    This paper presents the Spatiotemporal Fusion Transformer (STFT), a Transformer architecture designed for large-scale traffic flow forecasting. STFT incorporates seasonality encoding, tubelet embedding, and a graph-based token permutator to effectively capture complex spatiotemporal dependencies. Evaluated across five real-world datasets spanning subdivision to state scales, the model outperforms state-of-the-art baselines while achieving up to 4.46 times faster runtime.
  zh: >-
    本文提出了面向大尺度交通流预测的时空融合 Transformer（STFT）架构。该模型引入季节性编码、管道块嵌入（tubelet embedding）以及基于图的令牌置换模块，以有效捕捉复杂的时空依赖关系。在涵盖社区至州级尺度的五个真实数据集上的实验表明，STFT 在预测精度上超越了现有最先进方法，且运行速度最高提升达 4.46 倍。
cover: ./cover.jpg
coverAlt:
  en: "Figure 1 from the paper: the STFT architecture with seasonality encoding, tubelet embedding and token permutator."
  zh: "论文图 1：STFT 模型结构，包括季节性编码、Tubelet 嵌入和 token 置换模块。"
links:
  paper: https://doi.org/10.1016/j.inffus.2024.102293
featured: false
---
