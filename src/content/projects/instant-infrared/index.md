---
title:
  en: "Instant infrared: Estimating urban surface temperatures from street view imagery"
short: Instant infrared
theme: sustainability
type: paper
year: 2024
date: 2024-09-28
venue: Building and Environment
authors: Mikita Klimenka, Kevin Zhao, Rainer Hilland, Fan Zhang, James Voogt, Carlo Ratti
members: [fan-zhang]
summary:
  en: >-
    This study proposes a deep learning approach to estimate building facade surface temperatures using only street view imagery and meteorological conditions, avoiding computationally intensive micrometeorology simulations. Validated against thermal-camera measurements in London, Ontario, the model outperformed the TUF-3D simulation model. The findings demonstrate that accurate urban surface temperature estimation can be achieved with substantially simpler inputs and lower computational cost.
  zh: >-
    本研究提出了一种深度学习方法，仅利用街景影像与气象条件即可估算建筑立面表面温度，从而避免高昂的微气象数值模拟开销。在加拿大安大略省伦敦市开展的热像仪实测验证表明，该模型的估算精度优于 TUF-3D 模拟模型。研究表明，借助大幅简化的输入数据与更低的计算成本即可实现准确的城市表面温度估算。
cover: ./cover.jpg
coverAlt:
  en: "Figure 3 from the paper: a generator (Pix2PixHD or ViT-MAE) turns an RGB street view image plus solar and orientation conditions into a predicted thermal image, trained with VGG, GAN and L1 losses."
  zh: 论文图 3：生成器（Pix2PixHD 或 ViT-MAE）将 RGB 街景图像及太阳、朝向等条件转换为预测热红外图像，并用 VGG、GAN 和 L1 损失训练。
links:
  paper: https://doi.org/10.1016/j.buildenv.2024.112122
featured: false
---
