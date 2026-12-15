---
title: "NotesChoreo"
excerpt: "Independent Project"
homepage_note: "Bridging Choreography and AI Through Movement Analysis and Creative Exploration"
collection: projects
order: 1
preview_image: /images/note_.png
author_profile: false
share: false
comments: false
---

## Project Overview

NotesChoreo is a local-first, computer vision-based system for dance analysis and creative exploration. It processes dance images and videos to analyze poses and movements, organize observations into editable notes, and explore creative support through movement suggestions and visual references.


## Motivation & Design

- **Personal Motivation:** Inspired by my experience in ballet, contemporary dance, and choreography, I wanted to develop a tool to analyze movements, document practice, and explore creative ideas. It could offer suggestions when choreographing independently.
- **Computer Vision:** Chose a vision-based approach to work with dancers' existing photos and videos without requiring additional wearable devices.
- **Local-First Design:** Prioritized local media processing and data management.
- **Design Goal:** Connect movement analysis, structured documentation, and creative exploration within one system.


## System Design & Key Features


### Dance Analysis & Documentation

- **Human Pose Estimation**
  - Extracts 33 body landmarks from dance images and video frames.
  - Analyzes joint angles, relative distances, and body orientation.

- **Static Pose Recognition**
  - Analyzes individual body configurations.
  - Recognizes target ballet poses, including Arabesque and Attitude.

- **Temporal Action Recognition**
  - Analyzes movement-related features across video frames.
  - Supports recognition of dynamic actions.

- **Structured Dance Notes**
  - Organizes recognition results and movement observations into textual notes.
  - Allows users to review, manage, and edit recorded information.

### Creative Support

- **Creative Suggestions:** Generates movement-related stage elements suggestions to support creative thinking and choreography development.
- **Text-to-Image Generation:** Explores translating textual descriptions of dance movements into visual references.
- **Visual Accuracy:** Considers joint configurations, limb angles, and body orientation when developing dance-related visual references.


## Challenges & Development

- **Fine-Grained Recognition:** Found that visually similar poses remained difficult to distinguish based on subtle differences in body configuration.
- **Temporal Segmentation:** Identified that incomplete or inaccurately segmented video clips could lead to incorrect action recognition.
- **Independent ML Exploration:** Established a separate training and evaluation pipeline to explore machine learning without disrupting the existing application.
- **Dataset Development:** Began building a task-specific dataset using self-recorded ballet and contemporary dance videos, focusing on single-person recordings, clearly defined movement categories, and temporal annotations.


## Reflection & Future Directions

- **Movement Understanding:** Recognized the importance of combining joint-level features, full-body configurations, and temporal movement patterns to understand dance.
- **Multimodal AI:**  Interested in how AI can interpret non-verbal cues, such as gestures and movements, and understand the meanings and emotions they may convey through visual and language information.
- **Machine Learning:** Plan to further develop the task-specific dataset and explore ML-based dance recognition.
- **Cross-Scale Representation:** Interested in integrating information across different spatial and temporal levels, from individual joints to complete movement sequences and semantic descriptions.
- **Creative Exploration:** Aim to further connect movement analysis, language, and visual generation to support both dance understanding and creative expression.


<div class="project-figure">
  <img src="/images/note 1.png" alt="note">
</div>
<p class="capstone-caption">
  Project Preview & Key Features
</p>
