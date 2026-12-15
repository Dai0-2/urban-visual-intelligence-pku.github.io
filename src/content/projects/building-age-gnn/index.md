---
title:
  en: "A multi-view graph neural network for building age prediction"
short: BAPN
theme: sustainability
type: paper
year: 2024
date: 2024-11-07
venue: ISPRS Journal of Photogrammetry and Remote Sensing
authors: Yi Wang, Yizhi Zhang, Quanhua Dong, Hao Guo, Yingchun Tao, Fan Zhang
members: [yi-wang, fan-zhang]
summary:
  en: >-
    Building age matters for estimating building energy use, but survey records are often incomplete. BAPN is a
    multi-view graph neural network that predicts building age from footprints by modelling spatial autocorrelation,
    spatial heterogeneity and semantic similarity between buildings. It reaches 61% to 80% accuracy on three large
    building datasets, beats existing baselines, and is used to fill missing ages inside Beijing's Fifth Ring Road.
  zh: >-
    建筑年代是估算建筑能耗的重要信息，但调查数据往往缺失。BAPN 是一个多视图图神经网络，
    基于建筑轮廓，同时建模建筑之间的空间自相关、空间异质性和语义相似性来预测建筑年代。
    在三个大规模建筑数据集上准确率为 61% 到 80%，优于现有方法，并用于补全北京五环内缺失的建筑年代。
cover: ./cover.jpg
coverAlt:
  en: "Figure 1 from the paper: the BAPN framework, from building attributes and graph construction to graph learning and inference."
  zh: 论文图 1：BAPN 框架，从建筑属性、图构建到图学习与推断。
links:
  paper: https://doi.org/10.1016/j.isprsjprs.2024.10.011
featured: false
---
