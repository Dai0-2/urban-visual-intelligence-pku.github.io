---
title:
  en: "UrbanAlign: Post-hoc Semantic Calibration for VLM-Human Preference Alignment"
short: UrbanAlign
theme: perception
type: paper
year: 2026
date: 2026-09-10
venue: ECCV 2026
authors: Yecheng Zhang, Rong Zhao, Zhizhou Sha, Yong Li, Lei Wang, Ce Hou, Wen Ji, Hao Huang, Yunshan Wan, Jian Yu, Junhao Xia, Yuru Zhang, Chunlei Shi
members: [yong-li, lei-wang, ce-hou]
summary:
  en: >-
    This paper introduces UrbanAlign, a post-hoc semantic calibration framework that aligns frozen vision-language models (VLMs) with human judgments of urban scenes without modifying model weights. The method mines interpretable evaluation dimensions, extracts concept scores through an Observer-Debater-Judge chain, and calibrates them to human ratings via locally weighted ridge regression. Evaluated on Place Pulse 2.0 across six perception categories, UrbanAlign achieves 72.2% accuracy, outperforming zero-shot VLM prompting by 15.5 percentage points.
  zh: >-
    本文提出了事后语义校准框架 UrbanAlign，旨在不修改模型权重的前提下，使冻结参数的视觉语言模型（VLM）与人类对城市场景的评判保持一致。该方法挖掘可解释的评估维度，通过“观察者—辩论者—评判者”链式结构提取概念得分，并采用局部加权岭回归将其校准至人类评分。在 Place Pulse 2.0 数据集的六个感知类别评测中，UrbanAlign 取得了 72.2% 的准确率，较零样本视觉语言模型提示高出 15.5 个百分点。
cover: ./cover.png
coverAlt:
  en: >-
    Figure 1 from the paper: supervised models and zero-shot VLM prompting compared with UrbanAlign, which calibrates frozen-VLM concept vectors with local alignment.
  zh: >-
    论文图 1：监督模型、零样本 VLM 与 UrbanAlign 的对比；UrbanAlign 对冻结 VLM 提取的概念向量做局部对齐校准。
links:
  paper: https://doi.org/10.1007/978-3-032-37132-4_18
  arxiv: https://arxiv.org/abs/2602.19442
featured: false
---
