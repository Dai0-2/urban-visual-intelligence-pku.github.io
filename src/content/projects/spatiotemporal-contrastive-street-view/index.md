---
title:
  en: "Learning street view representations based on a spatiotemporal contrastive learning framework"
short: Street view contrastive
theme: fusion
type: paper
year: 2025
date: 2025-12-24
venue: Computers, Environment and Urban Systems
authors: Yong Li, Yingjing Huang, Fan Zhang
members: [yong-li, yingjing-huang, fan-zhang]
summary:
  en: >-
    This work proposes a self-supervised framework that learns street view image representations from the time and
    place where images were taken. Contrasting images of the same spot across years captures the stable built
    environment, while contrasting nearby views at the same time captures neighbourhood ambiance. The learned
    representations outperform supervised and unsupervised baselines on place recognition, socioeconomic estimation
    and perception tasks.
  zh: >-
    本文提出一个自监督框架，利用街景图像的拍摄时间和位置来学习图像表征。
    对比同一地点不同年份的图像，可以学到相对稳定的建成环境特征；对比同一时间的邻近街景，可以学到街区氛围。
    学到的表征在地点识别、社会经济估计和环境感知任务上均优于有监督和无监督基线。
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
