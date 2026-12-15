---
title:
  en: "WeMMU: Enhanced Bridging of Vision-Language Models and Diffusion Models via Noisy Query Tokens"
theme: foundation
type: paper
year: 2026
date: "2026"
venue: CVPR
authors: Jian Yang, Dacheng Yin, Xiaoxuan He, Yong Li, Fengyun Rao, Jing Lyu, Wei Zhai, Yang Cao, Zheng-Jun Zha
members: [yong-li]
summary:
  en: >-
    Efficiently connecting pre-trained vision-language models (VLMs) with diffusion models remains challenging because fixed learnable query tokens often suffer from task generalization collapse on unfamiliar tasks. This study proposes WeMMU, which introduces noisy query tokens optimized end-to-end to establish a distributed representation space between VLMs and diffusion models, strengthening continual learning. A variational autoencoder (VAE) branch with linear projection is further integrated to recover fine-grained visual details. Experimental evaluations demonstrate that this approach mitigates generalization collapse and achieves stable continual learning across diverse tasks.
  zh: >-
    如何高效桥接预训练视觉语言模型（VLM）与扩散模型仍具挑战，现有固定数量的可学习查询词元方法在面对远离预训练任务的新任务时易出现任务泛化崩溃。为此，本研究提出WeMMU，通过端到端优化噪声查询词元在视觉语言模型与扩散模型间构建分布式表征空间，以增强持续学习能力。此外，模型引入带线性投影的变分自编码器（VAE）分支以恢复细粒度图像细节。实验表明，该方法有效缓解了泛化崩溃问题，并在多样化任务中实现了稳定的持续学习。
links:
  paper: https://openaccess.thecvf.com/content/CVPR2026/html/Yang_WeMMU_Enhanced_Bridging_of_Vision-Language_Models_and_Diffusion_Models_via_CVPR_2026_paper.html
  arxiv: https://arxiv.org/abs/2512.02536
---
