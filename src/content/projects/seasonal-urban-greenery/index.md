---
title:
  en: "Estimating seasonal urban greenery with street view and satellite imagery: a cross-season weight regression approach"
short: CSWR
theme: perception
type: paper
year: 2026
date: 2026-09-21
venue: Geo-spatial Information Science
authors: Jin Zhu, Fan Zhang, Yuan Ding, Kai Cao, Ziyue Cao, Xiangnan Gao
members: [fan-zhang]
summary:
  en: >-
    Addressing temporal gaps in street view imagery (SVI) for tracking streetscape greenery, this study proposes a Cross-Season Weight Regression (CSWR) model integrating SVI and satellite imagery to reconstruct missing-season green view index (GVI) values. CSWR combines Gaussian kernel local weights with Pearson-distance seasonal weights through weighted least squares. In Nanjing, China, CSWR achieves R² values of 0.513 in spring, 0.663 in summer, 0.557 in autumn, and 0.510 in winter—outperforming ordinary least squares by 9.8, 19.4, 14.9, and 10.9 percentage points—enabling city-wide seasonal greenery mapping.
  zh: >-
    针对街景影像时间分辨率低、难以连续刻画街道绿化季节变化的问题，本研究融合街景与卫星影像，提出了跨季节加权回归（CSWR）模型以重建缺失季节的绿视率（GVI）。该方法利用高斯核函数构建季内局部权重，结合皮尔逊距离构建跨季节权重，并通过加权最小二乘法估计模型参数。在南京市的实证中，CSWR 在春、夏、秋、冬四季的决定系数 R² 分别达到 0.513、0.663、0.557 和 0.510，较普通最小二乘法分别提升 9.8、19.4、14.9 和 10.9 个百分点，首次实现了覆盖全城路网的街道绿化季节性制图。
cover: ./cover.jpg
coverAlt:
  en: >-
    Figure 1 from the paper: the three-stage workflow of data collection, greenery extraction from Sentinel-2 and street view imagery, and CSWR modelling.
  zh: >-
    论文图 1：三阶段流程，包括数据采集、基于 Sentinel-2 和街景图像的绿化提取，以及 CSWR 建模估算。
links:
  paper: https://doi.org/10.1080/10095020.2026.2730047
featured: false
---
