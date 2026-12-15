---
title:
  en: "From Artifact Removal to Super-Resolution"
theme: foundation
type: model
year: 2022
date: "2022"
venue: "IEEE Transactions on Geoscience and Remote Sensing"
authors: "Jiaming Wang, Zhenfeng Shao, Xiao Huang, Tao Lu, Ruiqian Zhang, Yong Li"
members: [yong-li]
summary:
  en: >-
    Satellite image super-resolution methods often suffer from ringing artifacts due to detail loss during degradation. This study proposes a framework decomposing high-resolution images into low-resolution, artifact, and high-frequency components. It designs an artifact removal network using self-adaption difference convolution (SDC) to leverage structural priors for artifact prediction, coupled with a supervised structure correction (SSC) block linking artifact removal and high-frequency generation. Satellite imagery experiments confirm a superior tradeoff between reconstruction performance and computational cost compared with state-of-the-art methods.
  zh: >-
    卫星影像超分辨率方法常因退化过程中的细节丢失而产生振铃伪影。本研究提出一种将高分辨率影像分解为低分辨率、伪影与高频三部分的超分辨率框架。该方法设计了融合自适应差分卷积（SDC）的伪影去除网络以利用结构先验预测伪影图，并引入监督结构校正（SSC）模块以衔接伪影去除与高频细节生成。卫星影像实验表明，该方法相比现有前沿模型在重建精度与计算开销之间实现了更优权衡。
links:
  code: https://github.com/jiaming-wang/ARSRN
  paper: https://doi.org/10.1109/tgrs.2022.3196709
---
