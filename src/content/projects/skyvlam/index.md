---
title:
  en: "SkyVLaM: Multimodal Large Language Model for UAV Video Understanding in Remote Sensing"
short: SkyVLaM
theme: foundation
type: model
year: 2026
date: 2026-07
venue: WAICA 2026
authors: Kaiwen Jing, Ruixu Jia, Bingyao Li, Ruizhe Ou, Ming Wu, Chuang Zhang
members: [ruizhe-ou]
summary:
  en: >-
    Addressing language-conditioned segmentation of small, ambiguous targets in dynamic UAV videos, this paper presents SkyVLaM, a multimodal large language model for aerial video understanding. SkyVLaM generates regularized sparse tokens via a temporal basis perceiver while adaptively selecting a temporally coherent dense segment for high-resolution inspection, jointly processing both in an LLM. The authors also construct SkyVid—comprising 101 videos, 33.6K frames, and 1.53M pixel-level instances across video-grounded conversation and referring segmentation—and demonstrate improved token allocation and UAV video segmentation performance.
  zh: >-
    针对无人机动态视频中微小且视觉模糊目标的语言条件分割难题，本文提出面向无人机视频理解的多模态大语言模型 SkyVLaM。该模型通过时序基感知器生成正则化稀疏词元以捕获互补时序线索，同时自适应选择时间连贯的稠密片段进行高分辨率细查，并交由大语言模型联合推理。作者还构建了涵盖视频接地对话与指代分割的 SkyVid 数据集（包含 101 段视频、33.6K 帧与 153 万个像素级实例），实验表明 SkyVLaM 优化了视觉词元分配并提升了无人机视频分割性能。
cover: ./cover.png
links:
  arxiv: https://arxiv.org/abs/2607.17386
---
