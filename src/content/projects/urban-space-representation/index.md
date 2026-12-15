---
title:
  en: "Comprehensive urban space representation with varying numbers of street-level images"
short: Vision-LSTM
theme: foundation
type: paper
year: 2023
date: 2023-10-11
venue: Computers, Environment and Urban Systems
authors: Yingjing Huang, Fan Zhang, Yong Gao, Wei Tu, Fabio Duarte, Carlo Ratti, Diansheng Guo, Yu Liu
members: [yingjing-huang, fan-zhang]
summary:
  en: >-
    Single-image analysis fails to represent spatial units such as streets or grids containing varying numbers of street-level images. This study proposes Vision-LSTM, a deep learning module that derives unified vector representations from variable-sized street-level image sets within a spatial unit. Validated on urban village recognition, multimodal learning integrating street-level imagery, remote sensing imagery, and social sensing data achieves 91.6% overall accuracy. Vision-LSTM outperforms existing image fusion methods in capturing inter-image associations, advancing comprehensive multimodal urban space representation.
  zh: >-
    既有研究多局限于单张街景图像分析，难以表征包含不定数量街景图像的街道或格网等空间单元。为此，本研究提出深度学习模块 Vision-LSTM，可从空间单元内可变数量的街景图像集中提取统一向量表征。在城中村识别验证实验中，融合街景图像、遥感影像与社会感知数据的多模态学习取得了 91.6% 的总体准确率。相较于现有图像融合方法，Vision-LSTM 在捕捉街景图像间关联方面优势显著，有助于推动多模态城市空间综合表征研究。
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
