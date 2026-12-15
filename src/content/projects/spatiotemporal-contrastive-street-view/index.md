---
title:
  en: "Learning street view representations based on a spatiotemporal contrastive learning framework"
short: Street view contrastive
theme: foundation
type: paper
year: 2025
date: 2025-12-24
venue: Computers, Environment and Urban Systems
authors: Yong Li, Yingjing Huang, Fan Zhang
members: [yong-li, yingjing-huang, fan-zhang]
summary:
  en: >-
    This study proposes a self-supervised spatiotemporal contrastive learning framework to derive street-view image representations from capture time and location. By contrasting images of the same location across different years, the model captures stable built-environment features, while contrasting spatially nearby views from the same period encodes neighborhood ambiance. The resulting representations outperform both supervised and unsupervised baselines across place recognition, socioeconomic estimation, and urban perception tasks.
  zh: >-
    本研究提出一种基于拍摄时间与地点的自监督时空对比学习框架，用于学习街景影像表征。模型通过对比同一地点跨年份的影像以捕捉稳定的建成环境特征，并通过对比同时期邻近视角的影像以刻画街区氛围。所学习到的表征在地点识别、社会经济估计与城市感知等任务中均优于监督及无监督基线方法。
cover: ./cover.jpg
coverAlt:
  en: "Figure 2 from the paper: temporal and spatial contrastive learning on street view images and the downstream urban tasks."
  zh: 论文图 2：街景图像的时间与空间对比学习框架及下游城市任务。
links:
  paper: https://doi.org/10.1016/j.compenvurbsys.2025.102393
  arxiv: https://arxiv.org/abs/2502.04638
  code: https://github.com/yonglleee/UrbanSTCL
featured: false
---
