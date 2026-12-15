---
title:
  en: "Learning from leading indicators to predict long-term dynamics of hourly electricity generation from multiple resources"
short: ALI-GRU
theme: sustainability
type: paper
year: 2025
date: 2025-02-19
venue: Neural Networks
authors: Zhenghong Wang, Yi Wang, Furong Jia, Kun Liu, Yishan Zhang, Fan Zhang, Zhou Huang, Yu Liu
members: [yi-wang, furong-jia, fan-zhang]
summary:
  en: >-
    Some electricity generation series in a grid fluctuate earlier than others and can serve as leading indicators.
    This work models these cross-source, cross-region relations with a graph module (ALI-GC) and builds ALI-GRU for
    forecasting hourly generation up to a month ahead. On U.S. regional hourly data from 2018 to 2024 it outperforms
    state-of-the-art models by up to 11.63%.
  zh: >-
    电网中部分发电时间序列会比其他序列更早出现波动，可以作为“先行指标”。
    本文用图模块 ALI-GC 刻画不同能源、不同区域之间的这种关系，并提出 ALI-GRU 预测未来最长一个月的逐时发电量。
    在 2018–2024 年美国区域逐时发电数据上，其表现比现有最优模型最多提升 11.63%。
cover: ./cover.png
coverAlt:
  en: "Figure 2 from the paper: the ALI-GRU architecture with the ALI-GC layer, encoder and decoder."
  zh: 论文图 2：ALI-GRU 模型结构，包括 ALI-GC 层、编码器和解码器。
links:
  paper: https://doi.org/10.1016/j.neunet.2025.107268
featured: false
---
