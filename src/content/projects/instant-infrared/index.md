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
    This paper estimates building facade surface temperatures with a deep learning model that needs only
    street view images and meteorological conditions, instead of heavy micrometeorology simulations.
    Tested in London, Ontario against thermal-camera measurements, it outperformed the TUF-3D simulation
    while using far simpler inputs and less computation.
  zh: >-
    本文用深度学习模型估算建筑立面的表面温度，只需街景图像和气象条件，而不必依赖计算量大的城市微气象模拟。
    在加拿大安大略省伦敦市用热像仪实测数据检验，模型精度优于 TUF-3D 模拟，且输入更简单、计算成本更低。
cover: ./cover.jpg
coverAlt:
  en: "Figure 3 from the paper: a generator (Pix2PixHD or ViT-MAE) turns an RGB street view image plus solar and orientation conditions into a predicted thermal image, trained with VGG, GAN and L1 losses."
  zh: 论文图 3：生成器（Pix2PixHD 或 ViT-MAE）将 RGB 街景图像及太阳、朝向等条件转换为预测热红外图像，并用 VGG、GAN 和 L1 损失训练。
links:
  paper: https://doi.org/10.1016/j.buildenv.2024.112122
featured: false
---
