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
    SMCET is a pan-sharpening model that exploits self-similarity in remote sensing images, which existing deep methods
    tend to ignore and which causes artifacts such as ringing. A Self-Similarity Refinement Transformer captures
    self-similarity in the frequency and spatial domains, and a symmetric encoder-decoder models it across scales.
    Experiments on several satellite datasets show better texture and spectral detail than existing methods.
  zh: >-
    SMCET 是一个利用遥感影像自相似性的全色锐化模型，现有深度方法往往忽略这一点，导致振铃等伪影。
    模型用 Self-Similarity Refinement Transformer 在频域和空间域捕捉单一尺度内的自相似性，再用对称的编码器-解码器在多尺度上建模。
    在多个卫星数据集上，其纹理和光谱细节优于现有方法。
cover: ./cover.jpg
coverAlt:
  en: "Figure 1 from the paper: the symmetric multi-scale transformer architecture of SMCET."
  zh: 论文图 1：SMCET 的对称多尺度 Transformer 结构。
links:
  paper: https://doi.org/10.1016/j.neunet.2025.107226
  code: https://github.com/yonglleee/SMCET
featured: false
---
