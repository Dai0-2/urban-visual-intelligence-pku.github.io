---
title:
  en: "OpFlow: Learning Opportunity-Conditioned Choice Potentials for Robust OD Flow Prediction"
short: OpFlow
theme: mobility
type: paper
year: 2026
date: 2026-07-03
venue: arXiv
authors: Changjian Liu, Yong Gao, Yuqing Wang, Leyi Su, Honglei Guo, Zhiyang Wang, Xiaoyu Wang, Fan Zhang
members: [yuqing-wang, fan-zhang]
summary:
  en: >-
    Deep origin-destination (OD) flow models trained on raw counts suffer under distribution shift because count supervision conflates origin demand scale with destination allocation. To improve transferability, this study proposes OpFlow, a mechanism-constrained framework that learns identifiable row-centered choice potentials conditioned on spatial exposures and combines the induced allocation with a separately calibrated origin scale. Theoretical analysis shows classical spatial interaction laws emerge as restricted cases, and both synthetic shift benchmarks and a real-world experiment confirm enhanced robustness under environment shifts.
  zh: >-
    基于原始流量计数训练的深度起讫点（OD）流量预测模型在分布偏移下表现脆弱，因为原始计数监督混淆了出发地需求规模与目的地分配机制。为此，本研究提出机制约束框架OpFlow，通过学习以空间暴露条件为前提的可识别行中心化选择势能，并将由此导出的分配比例与独立校准的出发地规模相结合以重构流量。理论分析表明经典空间交互定律是其受限特例，合成偏移基准与真实世界实验均验证了该框架在环境变化下的更强稳健性。
cover: ./cover.jpg
coverAlt:
  en: "Figure 1 from the paper: from raw OD counts to the transferable exposure-to-choice mechanism."
  zh: 论文图 1：从原始 OD 计数到可迁移的“暴露—选择”机制。
links:
  arxiv: https://arxiv.org/abs/2607.03200
featured: false
---
