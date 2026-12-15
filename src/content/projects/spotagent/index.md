---
title:
  en: "SpotAgent: Grounding Visual Geo-localization in Large Vision-Language Models through Agentic Reasoning"
short: SpotAgent
theme: geoagent
type: paper
year: 2026
date: 2026-02
venue: KDD 2026
authors: Furong Jia, Ling Dai, Wenjin Deng, Fan Zhang, Chen Hu, Daxin Jiang, Yu Liu
members: [furong-jia, ling-dai, fan-zhang]
summary:
  en: >-
    To mitigate ungrounded predictions and hallucinations of large vision-language models in ambiguous visual geo-localization, this paper proposes SpotAgent, an agentic reasoning framework integrating visual interpretation with external tool verification. Operating in a ReAct loop with tools such as web search and maps, SpotAgent employs a three-stage post-training pipeline—supervised fine-tuning, multi-agent trajectory cold start, and reinforcement learning with Spatially-Aware Dynamic Filtering based on spatial difficulty. Experiments on standard benchmarks demonstrate state-of-the-art accuracy, delivering more precise and verifiable geo-localization.
  zh: >-
    为缓解大型视觉语言模型在视觉线索稀疏或模糊的地理定位场景中产生的幻觉与无依据预测，本文提出融合视觉解译与外部工具验证的智能体推理框架 SpotAgent。该框架基于 ReAct 范式调用网络搜索和地图等工具，并采用三阶段后训练流程：基础对齐的监督微调、基于多智能体合成轨迹的智能体冷启动，以及结合空间感知动态过滤策略的强化学习。在标准基准上的大量实验表明，SpotAgent 取得了最先进的定位精度，有效抑制了幻觉并实现了精准、可验证的地理定位。
cover: ./cover.png
coverAlt:
  en: SpotAgent's agentic reasoning loop and comparison with standard thinking mode.
links:
  paper: https://dl.acm.org/doi/10.1145/3770855.3817948
  arxiv: https://arxiv.org/abs/2602.09463
  code: https://github.com/Dai0-2/Spotagent
  dataset: https://huggingface.co/datasets/jiafr1802/SpotAgenticCoT
  project: https://jiafr1802.github.io/SpotAgent-Paper/
featured: true
---