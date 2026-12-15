---
title:
  en: "A temporal attention-based multi-scale generative adversarial network to fill gaps in time series of MODIS data for land surface phenology extraction"
short: MODIS gap filling
theme: foundation
type: paper
year: 2024
date: 2024-12-09
venue: Remote Sensing of Environment
authors: Yidan Wang, Wei Wu, Zhicheng Zhang, Ziming Li, Fan Zhang, Qinchuan Xin
members: [fan-zhang]
summary:
  en: >-
    Clouds and other quality problems leave gaps in MODIS image time series, which makes it harder to extract land surface phenology. This paper fills those gaps with a generative adversarial network whose generator combines multi-scale feature extraction with temporal attention. The reconstructed series are then used to extract land surface phenology, with test regions in North America, Europe and China.
  zh: >-
    云和其他质量问题会让 MODIS 影像时间序列出现缺失，影响地表物候的提取。本文用生成对抗网络填补这些缺失，生成器结合了多尺度特征提取和时间注意力机制。重建后的时间序列用于提取地表物候，测试区覆盖北美、欧洲和中国。
cover: ./cover.jpg
coverAlt:
  en: >-
    Figure 2 from the paper: the workflow of dataset preprocessing, GAN training and reconstruction of gap-filled MODIS images.
  zh: >-
    论文图 2：数据预处理、GAN 训练和 MODIS 影像缺失重建的整体流程。
links:
  paper: https://doi.org/10.1016/j.rse.2024.114546
featured: false
---
