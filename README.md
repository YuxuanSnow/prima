<h1 align="center">PRIMA</h1>

<h3 align="center">Plausible Human-Object-Scene Reconstruction<br>with Interaction-Guided Multi-modal Agents</h3>

<p align="center">
  <a href="https://yuxuan-xue.com/">Yuxuan Xue</a><sup>1,*</sup> ·
  <a href="https://pradyumnaym.github.io/">Pradyumna YM</a><sup>2,*</sup> ·
  <a href="https://yuxuan-xue.com/">Margaret Kostyrko</a><sup>1</sup> ·
  <a href="https://fugtemypt123.github.io/">Shaofeng Yin</a><sup>1</sup> ·
  <a href="https://kai422.github.io/">Kai Xu</a><sup>1</sup> ·
  <a href="https://virtualhumans.mpi-inf.mpg.de/people/pons-moll.html">Gerard Pons-Moll</a><sup>2,3</sup> ·
  <a href="https://havenfeng.github.io/">Haiwen Feng</a><sup>1,4</sup>
</p>

<p align="center">
  <sup>1</sup>Impossible Inc. ·
  <sup>2</sup>University of Tübingen, Tübingen AI Center ·
  <sup>3</sup>Max Planck Institute for Informatics, Saarland Informatics Campus ·
  <sup>4</sup>University of California, Berkeley
  <br>
  <sup>*</sup>Equal contribution
</p>

<p align="center">
  <a href="https://yuxuan-xue.com/prima/"><img alt="Project page" src="https://img.shields.io/badge/Project-Page-1f6feb"></a>
  <a href="https://arxiv.org/abs/2612.17240"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2612.17240-b31b1b"></a>
  <a href="https://arxiv.org/pdf/2612.17240"><img alt="Paper PDF" src="https://img.shields.io/badge/Paper-PDF-555555"></a>
</p>

https://github.com/user-attachments/assets/8d77416c-2759-4da6-a7a8-2e819ac761bd

**From a photo to a 3D scene you can walk around.**
PRIMA is a multimodal agent that reconstructs people, objects and the scene together from a single image,
as separate meshes you can relight, edit, animate and even 3D print.

## Code

The code will be released in this repository. Star or watch it to hear when it is out.

## Method

<p align="center">
  <img src="assets/overview.jpg" alt="Overview of the PRIMA pipeline." width="100%">
</p>

A multi-modal agent first writes an interaction scene graph: who touches what, with which body part,
visible or hidden. A contact solver and an editing agent then refine the scene until the checks pass.

## More scenes

Each reconstruction is made from the single photograph on its left.
More results, edits, animations and 3D prints are on the [project page](https://yuxuan-xue.com/prima/).

https://github.com/user-attachments/assets/8fdc7be0-55bd-41e9-b7b7-69d4273503b7

## Abstract

Reconstructing human activity from a single photograph requires understanding of both scene geometry
and the interactions between people and their surroundings. Due to monocular ambiguity, a
reconstruction can agree with the source image while leaving a person floating above a seat or
reaching past an object in depth. We introduce PRIMA, a system that reconstructs editable holistic 3D
scenes with separate objects and articulated people, organized around an interaction scene graph. A
multi-modal agent infers person–object relations, each identifying a target entity and regions of the
human body surface. These relations provide a shared specification for geometric optimization, agentic
editing, and candidate assessment. A contact solver proposes bounded body updates, while an editing
agent addresses unresolved checks by revising people, objects, and scene appearance. Candidate scenes
are assessed against fixed criteria using geometric contact measurements and system-rendered multi-view
evidence. On PROX and HOI-M3, PRIMA achieves contact F1 scores of 0.44 and 0.66, a relative improvement
of 22% and 50% over the strongest baselines. Comparisons from a shared initialization show
complementary benefits from relation-driven contact optimization and agentic refinement. The resulting
scenes support reposing, relighting, material editing, and composition across reconstructions, enabling
diverse downstream applications.

## Citation

```bibtex
@article{xue2026prima,
  title   = {{PRIMA}: Plausible Human-Object-Scene Reconstruction with Interaction-Guided Multi-modal Agents},
  author  = {Xue, Yuxuan and YM, Pradyumna and Kostyrko, Margaret and Yin, Shaofeng and Xu, Kai and Pons-Moll, Gerard and Feng, Haiwen},
  journal = {arXiv preprint arXiv:2612.17240},
  year    = {2026}
}
```
