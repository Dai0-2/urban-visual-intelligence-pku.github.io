---
title:
  en: "BMAT: a footprint-level building facade material dataset for 73 major cities worldwide"
short: BMAT
theme: sustainability
type: dataset
year: 2026
date: 2026-11-10
venue: Earth System Science Data
authors: Hanyu Yin, Fan Zhang, Yuqing Wang, Lun Wu, Yu Liu
members: [hanyu-yin, yuqing-wang, fan-zhang]
summary:
  en: >-
    To address the lack of individual-building material attributes, this study presents BMAT, a footprint-level dataset of dominant street-facing facade materials covering 22.09 million buildings across 73 major global cities. A fine-tuned vision-language model trained on 39,405 annotated samples infers materials from over 147 million temporally stamped street-view images (2007–2025), achieving an F1 score of 0.91 and 0.72–0.79 agreement with 50,823 Overture Maps records. BMAT reveals regional material signatures and facade transitions, supporting building energy, embodied carbon, microclimate, and hazard studies.
  zh: >-
    为弥补现有城市数据集中单体建筑材质属性的缺失，本研究发布了覆盖全球73个主要城市2,209万栋建筑的基底级主临街立面材质数据集BMAT。研究基于39,405个标注样本微调视觉语言模型，从2007–2025年间超过1.47亿张带时间戳的街景影像中自动推断立面材质，在测试集上取得0.91的F1分数，并与50,823条Overture Maps记录达到0.72–0.79的一致性。BMAT揭示了区域材质特征与立面演变趋势，为建筑能耗、隐含碳排放、城市微气候及灾害风险研究提供了关键数据支撑。
cover: ./cover.jpg
coverAlt:
  en: "Figure 1 from the paper: data collection, VLM-based material prediction and the multi-city dataset."
  zh: "论文图 1：数据采集、基于视觉语言模型的材料识别与多城市数据集构建。"
links:
  model: https://huggingface.co/yinjoy30/BMAT
  paper: https://doi.org/10.5194/essd-18-8191-2026
  code: https://github.com/yhyJoy/BMAT
  dataset: https://doi.org/10.6084/m9.figshare.31569370
featured: false
---
