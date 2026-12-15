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
    This study introduces UrbanVGGT, a pipeline for estimating metric sidewalk width from a single street-view image by combining semantic segmentation, feed-forward 3D reconstruction, adaptive ground-plane fitting, and camera-height scale calibration. On a Washington, D.C. benchmark, UrbanVGGT achieves a mean absolute error of 0.252 m, with 95.5% of estimates within 0.50 m, and ablations confirm scale calibration as most critical. Applied across three cities to build the 527-segment SV-SideWidth prototype, it demonstrates scalable attribute generation while noting the need for broader cross-city validation.
  zh: >-
    本研究提出UrbanVGGT方法，通过融合语义分割、前馈三维重建、自适应地平面拟合与基于相机高度的尺度标定，实现从单张街景影像中估算度量级人行道宽度。在华盛顿特区真值基准上的实验表明，UrbanVGGT的平均绝对误差为0.252米，95.5%的估算结果误差在0.50米以内，消融实验证实尺度标定为最关键模块。该方法在三座城市构建了涵盖527条OpenStreetMap路段的SV-SideWidth原型数据集，展现了可扩展属性生成的潜力，但投入权威规划应用前仍需更广泛的跨城验证。
cover: ./cover.jpg
coverAlt:
  en: "Figure 1 from the paper: the UrbanVGGT pipeline from street view image to sidewalk width."
  zh: "论文图 1：UrbanVGGT 从街景图像到人行道宽度的处理流程。"
links:
  paper: https://doi.org/10.5194/isprs-archives-xlix-b2-2026-559-2026
  arxiv: https://arxiv.org/abs/2603.22531
featured: false
---
