---
title:
  en: "Pan-sharpening via Symmetric Multi-Scale Correction-Enhancement Transformers"
short: SMCET
theme: foundation
type: paper
year: 2025
date: 2025-02-01
venue: Neural Networks
authors: Yong Li, Yi Wang, Shuai Shi, Jiaming Wang, Ruiyang Wang, Mengqian Lu, Fan Zhang
members: [yong-li, yi-wang, fan-zhang]
summary:
  en: >-
    Existing deep-learning pan-sharpening methods often overlook self-similarity in remote sensing imagery, causing inadequate texture–spectral fusion, ringing artifacts, and reduced clarity. To overcome these limitations, this paper proposes the Symmetric Multi-Scale Correction-Enhancement Transformers (SMCET) model. SMCET integrates a Self-Similarity Refinement Transformers (SSRT) module to capture intra-scale self-similarity across both frequency and spatial domains, alongside an encoder-decoder architecture that models cross-scale self-similarity through multi-scale transformations. Experiments across multiple satellite datasets demonstrate that SMCET surpasses existing methods, delivering superior texture and spectral detail preservation.
  zh: >-
    现有基于深度学习的全色锐化方法常忽略遥感影像中的自相似性，易导致纹理与光谱细节融合不足、振铃伪影及清晰度下降等问题。为此，本文提出对称多尺度校正增强 Transformer（SMCET）模型。SMCET 一方面引入自相似性细化 Transformer（SSRT）模块以在单一尺度内同时捕获频域与空间域的自相似性，另一方面依托编解码架构通过多尺度变换模拟跨尺度自相似过程。多组卫星数据集上的实验表明，SMCET 性能优于现有方法，能够保留更优异的纹理与光谱细节。
cover: ./cover.jpg
coverAlt:
  en: "Figure 1 from the paper: the symmetric multi-scale transformer architecture of SMCET."
  zh: 论文图 1：SMCET 的对称多尺度 Transformer 结构。
links:
  paper: https://doi.org/10.1016/j.neunet.2025.107226
  code: https://github.com/yonglleee/SMCET
featured: false
---
