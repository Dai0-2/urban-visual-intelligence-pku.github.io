---
title:
  en: "GeoPix: A Multimodal Large Language Model for Pixel-level Image Understanding in Remote Sensing"
short: GeoPix
theme: foundation
type: paper
year: 2025
date: 2025-05
venue: IEEE Geoscience and Remote Sensing Magazine
authors: Ruizhe Ou, Yuan Hu, Fan Zhang, Jiaxin Chen, Yu Liu
members: [ruizhe-ou, fan-zhang]
summary:
  en: >-
    To equip remote sensing multimodal large language models with pixel-level dialogue capabilities, this study proposes GeoPix, which integrates a mask predictor conditioned on segmentation token embeddings and a class-wise learnable memory module capturing dataset-wide geo-context for multi-scale object segmentation. The authors further build GeoPixInstruct—containing 65,463 images and 140,412 instances annotated with text, bounding boxes, and masks—and introduce a two-stage training strategy balancing text generation and mask prediction. Experiments confirm superior pixel-level segmentation while preserving competitive image- and region-level performance.
  zh: >-
    为赋予遥感多模态大语言模型像素级对话能力，本研究提出 GeoPix，通过引入基于分割词元嵌入的掩码预测器及类别级可学习记忆模块，捕获跨数据集的地理上下文以支持多尺度目标分割。作者还构建了包含 65,463 张影像与 140,412 个实例的 GeoPixInstruct 数据集（涵盖文本描述、边界框与掩码标注），并设计了两阶段训练策略以平衡文本生成与掩码预测。大量实验验证了 GeoPix 在像素级分割任务上的优越性，同时在图像级和区域级基准上保持了竞争力。
cover: ./cover.jpg
coverAlt:
  en: GeoPix handles captioning, visual question answering, referring segmentation and other tasks in one model.
  zh: GeoPix 在一个模型中完成描述、问答、指代分割等多种任务。
links:
  model: https://huggingface.co/Norman-ou/GeoPix-ft-sior_rsicap
  dataset: https://huggingface.co/datasets/Norman-ou/GeoPixInstruct-Anno
  paper: https://ieeexplore.ieee.org/document/10994415
  arxiv: https://arxiv.org/abs/2501.06828
  code: https://github.com/Norman-Ou/GeoPix
featured: true
---
