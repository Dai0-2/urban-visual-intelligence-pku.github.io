---
title:
  en: "Spatial cognitive maps learned from reinforcement learning agents through urban visual navigation tasks"
short: UrbanNav
theme: agent
type: paper
year: 2026
date: 2026-12-09
venue: Computers, Environment and Urban Systems (accepted 2026-12-09)
authors: Furong Jia, Yuqing Wang, Fan Zhang (仅列课题组作者 / Lab authors only)
members: [furong-jia, yuqing-wang, fan-zhang]
summary:
  en: >-
    We trained an agent to navigate street networks in Manhattan and Paris using street views and a destination, without an explicit map or its current coordinates. The agent learned spatial representations that encode its location and the direction and distance to the goal. Disabling units that encode distance to the goal impaired navigation.
  zh: >-
    我们让强化学习智能体根据街景和目的地信息，在曼哈顿和巴黎的街道上学习导航，训练时不提供地图或当前位置坐标。智能体学到的空间表征包含自身位置、目标方向和距离信息。禁用编码目标距离的神经单元后，智能体的导航表现随之下降。
cover: ./cover.jpg
coverAlt:
  en: Figure 2. The agent combines the current street view, its memory of previous views and the goal location to choose its next action.
  zh: 图 2. 智能体结合当前街景、先前的街景记忆和目标位置，决定下一步行动。
---
