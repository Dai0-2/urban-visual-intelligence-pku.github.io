---
title:
  en: "A Gravity-Informed Spatiotemporal Transformer for Human Activity Intensity Prediction"
short: Gravityformer
theme: mobility
type: paper
year: 2025
date: 2025-10-28
venue: IEEE Transactions on Pattern Analysis and Machine Intelligence
authors: Yi Wang, Zhenghong Wang, Fan Zhang, Chaogui Kang, Sijie Ruan, Di Zhu, Chengling Tang, Zhongfu Ma, Weiyu Zhang, Yu Zheng, Philip S. Yu, Yu Liu
members: [yi-wang, fan-zhang]
summary:
  en: >-
    To address uninterpretable spatial correlations and over-smoothing in human activity intensity prediction, this study proposes Gravityformer, a physics-informed spatiotemporal Transformer integrating the universal law of gravitation. The framework estimates spatially explicit mass parameters, learns physical spatial interactions via an adaptive gravity model to guide attention, and balances spatiotemporal learning through a parallel graph convolution Transformer. Experiments on six large-scale real-world datasets show superior performance over state-of-the-art benchmarks, while delivering geographically interpretable attention and improved zero-shot cross-region generalization.
  zh: >-
    针对人类活动强度预测中空间关联缺乏可解释性与过平滑的问题，本研究提出融合万有引力定律的物理引导时空Transformer框架（Gravityformer）。该框架基于时空嵌入估计空间显式质量参数，通过自适应引力模型学习物理空间交互以引导注意力机制，并结合并行时空图卷积Transformer平衡时空耦合学习。在六个大规模真实数据集上的实验表明，该模型性能优于现有前沿基准，同时具备地理规律可解释性与更强的零样本跨区域泛化能力。
cover: ./cover.jpg
coverAlt:
  en: "Figure from the paper (arXiv version): physics-informed modelling of spatial correlation, between unconstrained data-driven and fully constrained physics-driven approaches."
  zh: "论文插图（arXiv 版本）：物理引导的空间相关建模，介于无约束的数据驱动方法和强约束的物理驱动方法之间。"
links:
  paper: https://doi.org/10.1109/tpami.2025.3625859
  arxiv: https://arxiv.org/abs/2506.13678
featured: false
---
