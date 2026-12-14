---
title: "Optimal Placement for Modern Mixed Size Integrated Circuits"
excerpt: "Undergraduate Research Assistant"
collection: research
order: 1
preview_image: /images/researchpreview.png
author_profile: false
share: false
comments: false
---
## Research Overview
<p class="indent">
  Floorplanning is a critical step in integrated circuit design, influencing power consumption, timing performance, and chip area. A fundamental challenge in floorplanning is legalization—removing overlaps between macro blocks while preserving the quality of their original global placements. This research revisits a bisection-based floorplanning approach and introduces a simplified dynamic programming method for packing blocks with a slicing structure, along with a method for constructing slicing trees from analytic global placements. The approach is evaluated using DREAMPlace, a mixed-size placement tool. It achieves state-of-the-art legalization results for both hard and soft macro blocks across a range of aspect ratios.
</p>

## My Role & Contributions

I worked on implementing, debugging, and optimizing two placement legalization algorithms, Tetris and HCwT, in Rust.

My work involved:

**1. Algorithm Implementation**

**Tetris Algorithm**
- Implemented a sequential placement strategy that sorts blocks by their X coordinates and places them toward the left side of the legalization region.
- Positioned each block as close as possible to its preferred coordinates, allowing vertical displacement when necessary to achieve a further-left placement.

**HCwT Algorithm**
- Implemented a dynamic programming approach to distribute blocks across pairs of rows.
- Organized blocks in the heap by Y-coordinate, and sort the selected blocks by X-coordinate before evaluating the placement configuration.
- Implement callback functions to build and optimize partial placement solution by assigning blocks to the top or bottom rows.

**2. Cost Evaluation & Optimization**
- Used the square of the total displacement as the cost function for evaluating intermediate placement schemes.
- Implemented filtering mechanisms to eliminate configurations with significantly different row lengths; when row lengths were equal, discarded solutions with higher costs.
- Improved the placement algorithms to account for both displacement cost and row length balance when evaluating candidate configurations.

**3. Debugging & Refinement**
- Debugged the implementation of both algorithms, identified implementation issues, and refined their behavior.
- Optimized the Rust implementation of Tetris and HCwT to improve the placement process.

**4. Research Collaboration & Literature Review**
- Participated in regular individual and group meetings with the professor and research team to discuss research progress, address technical challenges, and evaluate potential solutions.
- Reviewed relevant research papers to understand existing methods, identify limitations, and explore potential improvements.


## Research Experience & Takeaways
<p class="indent">
  This research experience gave me practical experience translating algorithmic ideas into working implementations. It strengthened my implementation and debugging skills in Rust, while deepening my understanding of how algorithmic approaches apply to practical placement problems and how placement quality must be balanced with legalization constraints.
</p>

<div class="research-gallery">
  <img src="/images/research1.png" alt="Research figure ">
  <img src="/images/research3.png" alt="Research figure">
  <img src="/images/research2.png" alt="Research figure">
</div>
<p class="capstone-caption">
  The paper has been submitted and is not yet published. Images are included for illustrative purposes only.
</p>
