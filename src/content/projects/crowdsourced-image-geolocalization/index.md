---
title:
  en: "Multi-source geo-localization in urban built environments for crowd-sourced images by contrastive learning"
short: MSGD geo-localization
theme: fusion
type: paper
year: 2025
date: 2025-10-10
venue: ISPRS Journal of Photogrammetry and Remote Sensing
authors: Qianbao Hou, Ce Hou, Fan Zhang, Qihao Weng
members: [ce-hou, fan-zhang]
summary:
  en: >-
    This paper geo-locates crowd-sourced photos with a contrastive learning framework that matches them
    against both street-view and satellite images, and generates synthetic street views from satellite
    imagery where real ones are missing or outdated. It also releases MSGD, a dataset of 500k geo-tagged
    pairs from 12 cities on six continents, on which the method outperforms prior approaches.
  zh: >-
    论文提出一种对比学习框架，把众包照片同时与街景和卫星影像匹配来确定拍摄位置；
    在缺少或街景过时的地区，用卫星影像生成合成街景补足覆盖。
    作者还发布了 MSGD 数据集，包含六大洲 12 个城市的 50 万对带地理标签的图像，方法在该数据集上优于现有方法。
cover: ./cover.jpg
coverAlt:
  en: "Figure 2 from the paper: crowd-sourced images shown alongside matching street-view panoramas and satellite images."
  zh: 论文图 2：众包照片及与之对应的街景全景和卫星影像示例。
links:
  paper: https://doi.org/10.1016/j.isprsjprs.2025.09.024
  code: https://github.com/RCAIG/CrowdsourcingGeoLocalization
featured: false
---
