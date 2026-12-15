---
title:
  en: "UrbanVGGT: Scalable Sidewalk Width Estimation from Street View Images"
short: UrbanVGGT
theme: perception
type: paper
year: 2026
date: 2026-07-23
venue: The International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences
authors: Kaizhen Tan, Fan Zhang
members: [fan-zhang]
summary:
  en: >-
    UrbanVGGT estimates metric sidewalk width from a single street view image by combining semantic segmentation,
    feed-forward 3D reconstruction, ground-plane fitting and camera-height-based scale calibration. On a Washington, D.C.
    benchmark it reaches a mean absolute error of 0.252 m, with 95.5% of estimates within 0.5 m; the pipeline was also used
    to build SV-SideWidth, a prototype dataset of 527 street segments in three cities.
  zh: >-
    UrbanVGGT 从单张街景图像估计以米为单位的人行道宽度，流程包括语义分割、前馈式三维重建、地面平面拟合和基于相机高度的尺度标定。
    在华盛顿特区的基准数据上，平均绝对误差为 0.252 米，95.5% 的估计误差在 0.5 米以内；
    作者还用该方法为三个城市的 527 条街段生成了人行道宽度原型数据集 SV-SideWidth。
cover: ./cover.jpg
coverAlt:
  en: "Figure 1 from the paper: the UrbanVGGT pipeline from street view image to sidewalk width."
  zh: "论文图 1：UrbanVGGT 从街景图像到人行道宽度的处理流程。"
links:
  paper: https://doi.org/10.5194/isprs-archives-xlix-b2-2026-559-2026
  arxiv: https://arxiv.org/abs/2603.22531
featured: false
---
