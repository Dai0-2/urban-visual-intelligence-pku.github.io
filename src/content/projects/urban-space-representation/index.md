---
title:
  en: "Comprehensive urban space representation with varying numbers of street-level images"
short: Vision-LSTM
theme: fusion
type: paper
year: 2023
date: 2023-10-11
venue: Computers, Environment and Urban Systems
authors: Yingjing Huang, Fan Zhang, Yong Gao, Wei Tu, Fabio Duarte, Carlo Ratti, Diansheng Guo, Yu Liu
members: [yingjing-huang, fan-zhang]
summary:
  en: >-
    A street or grid cell can contain anywhere from a few to hundreds of street-level images, but earlier studies analysed images one at a time. This paper proposes Vision-LSTM, a module that turns a variable-size set of street-level images into one vector for the spatial unit. Combined with remote sensing and social sensing data, it recognises urban villages with 91.6% overall accuracy.
  zh: >-
    一条街道或一个网格里可能有几张到几百张街景图像，而以往研究大多只逐张分析。本文提出 Vision-LSTM 模块，把数量不定的一组街景图像聚合成代表该空间单元的向量。结合遥感和社会感知数据识别城中村，总体精度达到 91.6%。
cover: ./cover.jpg
coverAlt:
  en: >-
    Figure 3 from the paper: the Vision-LSTM module, which encodes a sequence of street-level images with a shared CNN and an LSTM into one image-set feature.
  zh: >-
    论文图 3：Vision-LSTM 模块，用共享参数的 CNN 和 LSTM 将一组街景图像编码为一个图像集特征。
links:
  paper: https://doi.org/10.1016/j.compenvurbsys.2023.102043
  code: https://github.com/yingjinghuang/Vision-LSTM
featured: false
---
