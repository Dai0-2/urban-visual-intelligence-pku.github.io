---
title:
  en: "A Decade of PhotoMappers: A Longitudinal Study of Crowdsourced Disaster Photos Geolocalization with Vision-Language Models and Geospatial Reasoning"
short: PhotoMappers
theme: geoagent
type: paper
year: 2026
date: 2026-10-11
venue: arXiv
authors: Hao Li, Wenping Yin, Fabian Deuser, Jia Jia, Ziqi Liu, Levente Juhász, Fan Zhang, Filip Biljecki
members: [fan-zhang]
summary:
  en: >-
    Using over a decade of crowdsourced disaster photos from PhotoMappers, this study investigates the evolving geography of disaster imagery and evaluates GeoAI against human interpretation. Combining longitudinal spatial analysis with cross-view geolocalization across VGI, street-view, and remote sensing imagery via Sinkhorn re-ranking achieves 40.90% R@1 (25.00%–65.07% annually), 61.10% R@5, and 69.45% R@10. Across 30 reasoning indicators, Qwen3.6-27B and InternVL3-8B reach 67% and 51% agreement respectively, underscoring that GeoAI should complement rather than replace human geographic judgment.
  zh: >-
    本研究基于PhotoMappers逾十年的众包灾害照片，探究灾害影像地理分布的时空演变，并对比GeoAI模型与人工地理判读能力。研究结合纵向空间分析与融合自发地理信息（VGI）、街景影像与遥感影像的跨视角地理定位方法，经Sinkhorn重排序后取得40.90%的R@1（逐年波动于25.00%–65.07%）、61.10%的R@5和69.45%的R@10。在30项地理推理指标评测中，Qwen3.6-27B与InternVL3-8B的总体一致率分别为67%和51%，表明GeoAI应作为人工地理判断的补充而非替代。
cover: ./cover.jpg
coverAlt:
  en: "Figure 2 from the paper: the PhotoMappers workflow, from activation and crowdsourcing to quality control and situational awareness."
  zh: 论文图 2：PhotoMappers 工作流程，从启动、众包到质量控制和态势感知。
links:
  arxiv: https://arxiv.org/abs/2610.15403
  code: https://github.com/bobleegogogo/PhotoMappers-VLM
featured: false
---
