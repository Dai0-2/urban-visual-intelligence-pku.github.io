---
title:
  en: "GeoBanana: Unified Generative Learning for Remote Sensing Perception"
short: GeoBanana
theme: foundation
type: paper
year: 2026
date: 2026-12-13
venue: arXiv
authors: Ruizhe Ou, Yong Li, Jiapeng Li, Fan Zhang
members: [ruizhe-ou, yong-li, jiapeng-li, fan-zhang]
summary:
  en: >-
    To unify multi-granularity remote sensing perception and incorporate output-level feedback, this study introduces GeoBanana, a generative learning framework spanning text and image generation. The authors construct the GeoBanana Corpus with 195,968 instruction-response pairs from 16 public sources across nine tasks, applying joint supervised fine-tuning followed by category-level reinforcement learning on generated semantic maps. GeoBanana reaches 69.96% mIoU on UAVid and 77.62% on VDD—surpassing its SFT baseline by 2.01 and 6.77 percentage points—while performing strongly on referring segmentation, relative depth estimation, and visual grounding.
  zh: >-
    为统一多粒度遥感感知任务并引入输出级反馈，本研究提出涵盖文本与图像生成的统一生成式学习框架 GeoBanana。作者整合 16 个公开数据源构建了包含 9 项任务、195,968 条指令-响应样本的 GeoBanana Corpus，并先对预训练生成器进行联合监督微调，再对生成的语义图实施类别级强化学习。GeoBanana 在 UAVid 和 VDD 数据集上分别取得 69.96% 和 77.62% 的 mIoU，较监督微调基线分别提升 2.01 和 6.77 个百分点，同时在指代分割、相对深度估计与视觉定位任务上表现优异。
cover: ./cover.png
coverAlt:
  en: "Figure 2 from the GeoBanana paper: joint supervised fine-tuning, diffusion reinforcement learning, and the Mixture-of-Transformers architecture."
  zh: "GeoBanana 论文图 2：联合监督微调、扩散强化学习与 Mixture-of-Transformers 架构。"
links:
  arxiv: https://arxiv.org/abs/2612.20380
featured: false
---
