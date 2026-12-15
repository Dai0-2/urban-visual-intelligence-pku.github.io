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
    UrbanAlign aligns a frozen vision-language model with human judgements of urban scenes without changing any model weights. It mines interpretable evaluation dimensions, extracts concept scores with an Observer-Debater-Judge chain, and calibrates them to human ratings with locally weighted ridge regression. On Place Pulse 2.0 it reaches 72.2% accuracy across six perception categories, 15.5 points above zero-shot VLM prompting.
  zh: >-
    UrbanAlign 在不修改任何模型权重的情况下，让冻结的视觉语言模型与人类对城市场景的判断对齐。它先自动挖掘可解释的评价维度，再用 Observer-Debater-Judge 链提取概念得分，最后用局部加权岭回归把得分校准到人类评分。在 Place Pulse 2.0 的六类感知任务上，准确率达到 72.2%，比零样本 VLM 高 15.5 个百分点。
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
