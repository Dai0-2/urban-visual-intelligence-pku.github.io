---
title:
  en: "Multi-source geo-localization in urban built environments for crowd-sourced images by contrastive learning"
short: MSGD geo-localization
theme: geoagent
type: paper
year: 2025
date: 2025-10-10
venue: ISPRS Journal of Photogrammetry and Remote Sensing
authors: Qianbao Hou, Ce Hou, Fan Zhang, Qihao Weng
members: [ce-hou, fan-zhang]
summary:
  en: >-
    To overcome sparse street-view coverage and temporal misalignment in geo-localizing urban crowd-sourced images (CSIs), this study introduces a contrastive learning framework combining street-view images (SVIs) and satellite images (SIs) via multi-scale channel attention, InfoNCE loss, and multi-view alignment. Satellite imagery is further used to synthesize SVIs where actual views are missing or outdated. Evaluated on the new Multi-Source Geo-localization Dataset (MSGD) of 500k geo-tagged pairs from 12 cities across six continents, the method outperforms state-of-the-art baselines, demonstrating SIs’ value as complementary geographic data.
  zh: >-
    针对城市建成环境中众包图像（CSIs）地理定位面临的街景覆盖稀疏与时间错位难题，本研究提出一种融合街景图像（SVIs）与卫星影像（SIs）的对比学习框架，结合多尺度通道注意力、InfoNCE损失函数及多视角对齐预处理以提升定位精度。在缺乏或过时街景的区域，该方法利用卫星影像生成合成街景以保障全面覆盖。在包含六大洲12座城市50万组地理标记图像对的新建多源地理定位数据集（MSGD）上的实验表明，该方法优于现有前沿基线，证实了卫星影像作为互补地理数据源的重要价值。
cover: ./cover.jpg
coverAlt:
  en: "Figure 2 from the paper: crowd-sourced images shown alongside matching street-view panoramas and satellite images."
  zh: 论文图 2：众包照片及与之对应的街景全景和卫星影像示例。
links:
  paper: https://doi.org/10.1016/j.isprsjprs.2025.09.024
  code: https://github.com/RCAIG/CrowdsourcingGeoLocalization
featured: false
---
