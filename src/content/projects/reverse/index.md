---
title:
  en: "REVERSE: Reinforcing Evidence Verification and Search for Agentic Image Geo-localization"
short: REVERSE
theme: geoagent
type: paper
year: 2026
date: 2026-05
venue: NeurIPS 2026
authors: Yong Li, Furong Jia, Dacheng Yin, Kang Rong, Fengyun Rao, Jing Lyu, Fan Zhang
members: [yong-li, furong-jia, fan-zhang]
summary:
  en: >-
    To emulate experts' iterative reasoning in image geo-localization, this paper proposes REVERSE, a multi-turn agentic framework reinforcing evidence search and verification. Leveraging tool-grounded trajectories, an offline search cache for stable reinforcement learning, and process rewards for visual grounding, query utility, and evidence discrimination, REVERSE trains agents to decide where to look, what to query, and which evidence to trust. With only a 4B model, it surpasses strong retrieval-augmented baselines and rivals substantially larger models on Im2GPS3k and YFCC4k.
  zh: >-
    为模拟人类专家在图像地理定位中的迭代推理过程，本文提出了强化证据检索与验证交互的多轮智能体框架REVERSE。借助基于工具的轨迹标注、用于稳定强化学习的离线检索缓存，以及针对视觉定位、查询效用与证据判别的过程奖励，REVERSE训练智能体自主决策观察区域、检索内容与可信证据。仅采用4B参数模型，该方法即在Im2GPS3k和YFCC4k基准上超越了强检索增强基线，并达到与大得多规模模型相当的性能。
cover: ./cover.jpg
coverAlt:
  en: REVERSE contrasts unreliable tool use with an evidence-driven agentic search and verification framework.
links:
  arxiv: https://arxiv.org/abs/2605.26861
  code: https://github.com/yonglleee/REVERSE
  dataset: https://huggingface.co/datasets/Jack11211/REVERSE
  project: https://jiafr1802.github.io/reverse-project-page/
featured: true
---