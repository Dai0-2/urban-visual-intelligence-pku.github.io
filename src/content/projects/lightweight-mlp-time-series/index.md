---
title:
  en: "A lightweight multi-layer perceptron for efficient multivariate time series forecasting"
theme: mobility
type: model
year: 2024
date: "2024-03"
venue: "Knowledge-Based Systems"
authors: "Zhenghong Wang, Sijie Ruan, Tianqiang Huang, Haoyi Zhou, Shanghang Zhang, Yi Wang, Leye Wang, Zhou Huang, Yu Liu"
members: [yi-wang]
summary:
  en: >-
    Balancing forecasting accuracy and computational efficiency remains challenging for deep learning models in multivariate time series applications such as traffic management and energy dispatching. This paper introduces Time Series MLP (TSP), a lightweight multi-layer perceptron architecture built upon PrecMLP and a computationally free Precurrent mechanism that jointly captures temporal locality and inter-variate dependencies. Across 16 benchmark datasets covering long-term time-series and traffic forecasting, TSP outperforms state-of-the-art baselines while reducing practical CPU training time by at least 95.97%.
  zh: >-
    在交通管理与能源调度等多元时间序列预测应用中，深度学习模型往往难以兼顾预测精度与计算效率。本文提出了一种轻量级多层感知机架构——时间序列多层感知机（TSP），其基于PrecMLP及无额外计算开销的Precurrent机制，可同时刻画时间局部性与变量间依赖关系。在涵盖长期时间序列预测与交通预测任务的16个基准数据集上的广泛实验表明，TSP的性能超越现有前沿方法，同时将CPU实际训练耗时至少降低了95.97%。
links:
  paper: https://doi.org/10.1016/j.knosys.2024.111463
---
