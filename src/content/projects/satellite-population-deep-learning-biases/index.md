---
title:
  en: "Sensing Population Distribution from Satellite Imagery Via Deep Learning:Model Selection, Neighboring Effects, and Systematic Biases"
theme: sensing
type: empirical
year: 2021
date: "2021"
venue: "IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing"
authors: "Xiao Huang, Di Zhu, Fan Zhang, Tao Liu, Xiao Li, Lei Zou"
members: [fan-zhang]
summary:
  en: >-
    This study systematically compares deep learning models for estimating population distribution from satellite imagery, examining neighboring effects and systematic estimation biases. Four architectures—VGG, ResNet, Xception, and DenseNet—are trained end-to-end to map Sentinel-2 image patches to LandScan population grid counts across varying neighborhood sizes. Results show that DenseNet achieves the best performance and VGG the worst across all metrics and scenarios. Contrary to prior studies, increasing neighborhood size consistently degrades accuracy, while all models systematically overestimate sparsely populated patches and underestimate densely populated ones.
  zh: >-
    本研究系统比较了基于卫星影像估算人口分布的深度学习模型，并探讨了邻域效应与系统性估算偏差。研究采用端到端方式训练了VGG、ResNet、Xception和DenseNet四种架构，在不同邻域尺度下建立Sentinel-2影像切片与LandScan人口格网数据的映射关系。结果表明，在所有评估指标与邻域情景下，DenseNet表现最优，而VGG表现最差。与既有研究相反，增大邻域尺寸会普遍降低所有模型的估算精度，且各模型均存在系统性偏差，即高估人口稀疏区域并低估人口密集区域。
links:
  paper: https://doi.org/10.1109/jstars.2021.3076630
---
