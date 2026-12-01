---
layout: research_post
title: "Crime Scene MR: Mixed-Reality Training for Crime Scene Documentation"
date: 2026-12-01
categories: ["Research Projects"]
cover: "blog/crime-scene-mr-mixed-reality-training-for-crime-scene-documentation.webp"
tags: ["mixed-reality", "crime-scene-investigation", "forensic-documentation", "criminal-justice-education", "meta-quest"]
project_id: crime-scene-mr-mixed-reality-training-for-crime-scene-documentation
---

## What problem this addresses

At a crime scene, the first job is to record the scene before anything is moved. Each item of evidence is flagged, numbered, photographed with a scale, packaged in the right container, and tracked in a chain of custody. Students in a criminal investigation course cannot practice this routine on real scenes. A staged scene in a classroom is possible, but it has to be reset for every student, and the instructor can only watch one student at a time.

This project started in November 2026 with Dr. Cheng-Hsien Lin from the Department of Criminal Justice. After seeing a headset recording of an early prototype, Dr. Lin sent us the target group (students in the Criminal Investigation class), a 41-item checklist in six groups, a list of objects in ten categories, and three starting scenarios: a residential burglary, a suspicious death in an apartment, and an assault in a parking lot. Two of Dr. Lin's requirements shaped the design. First, not every object at a scene is evidence. Second, a student cannot confirm by looking that a stain is blood or who touched an object, so some conclusions have to stay preliminary until a laboratory or an expert reports back.

## Approach

Crime Scene MR is a mixed reality (MR) application for the Meta Quest 3S, built in Unity with the Meta XR SDK and the Mixed Reality Utility Kit (MRUK). The trainee walks through a real room seen through passthrough, and virtual evidence is placed on the floor, the table, and the walls around an origin marked on the floor. The real room and its furniture stay real, and only small objects and decals are virtual. The benefit is that one room can host several scenes, and each scene is a layout file placed relative to the origin. We assume the room has no window, so the burglary scene renders its broken window on a wall. Our first build on the headset ran passthrough, MRUK room loading, and depth occlusion at 71 to 74 frames per second.

The tutorial scene (S0) holds seven items of evidence and one distractor (see Figure 1). In the video above and in the figures below, a grey mesh stands in for the room instead of passthrough.

<figure id="fig-1" class="labnews-gallery-item" markdown="0">
<img src="{{ '/images/research/crime-scene-mr/s0-overview.jpg' | relative_url }}" alt="Grey simulated room with a green origin cross on the floor, a knife, a red stain, a faint shoe print and a cartridge case on the floor, and a handgun, a pen and a bottle on a brown table" loading="lazy">
<figcaption>Figure 1. The tutorial scene (S0) in a simulated room. The handgun, a pen used as a distractor, and a bottle stand on the table. A bloodstain, a footwear impression, a knife, and a cartridge case lie on the floor near the green origin cross.</figcaption>
</figure>

The right thumbstick opens a wheel of six tools, namely, the flag, the evidence marker, the camera, the photo scale, the UV light, and the fingerprint kit (see Figure 2), and on the same controller, Trigger uses the current tool and Grip collects. Nothing in the scene glows when the controller points at it, so the trainee has to flag a spot to declare that it is evidence, and a flag on the distractor counts against the trainee. We made this choice so that the log can count both missed evidence and false alarms, which a highlight on hover would hide.

<figure id="fig-2" class="labnews-gallery-item" markdown="0">
<img src="{{ '/images/research/crime-scene-mr/tool-wheel.jpg' | relative_url }}" alt="Radial menu with six tools: Flag, Evidence marker, Camera, Photo scale, UV light and Fingerprint kit, with Camera highlighted" loading="lazy">
<figcaption>Figure 2. The tool wheel on the right controller. The six tools are the flag, the evidence marker, the camera, the photo scale, the UV light, and the fingerprint kit.</figcaption>
</figure>

The tutorial walks through the routine in nine steps, in which the trainee first reads the briefing and confirms gloves, and then photographs the room as found from three corners before anything is marked. For each item, the trainee places a flag, a numbered marker, and a photo scale, and then takes three photographs: an overview of the surroundings, a mid-range shot with the marker in frame, and a close-up within half a meter with the scale beside the item (see Figure 3). The camera checks the distance and what is in frame, and the trainee sees whether a shot counts. Standing within 30 cm of the bloodstain or 40 cm of the footwear impression is logged as a step violation.

<figure id="fig-3" class="labnews-gallery-item" markdown="0">
<img src="{{ '/images/research/crime-scene-mr/marker-scale.jpg' | relative_url }}" alt="Virtual camera held over a flagged shoe print with marker number 4 and an L-shaped photo scale beside it; a message reads Close photo of #4 saved" loading="lazy">
<figcaption>Figure 3. Documenting the footwear impression. The flag, marker #4, and the photo scale are in place, and the camera screen shows the accepted close-up. The bloodstain at the lower right is already flagged.</figcaption>
</figure>

Grip on a marker opens an evidence tag that is filled in from the log, with the description, the location relative to the origin, the time, and the trainee's ID (see Figure 4), and the trainee then chooses one of eight containers. A knife goes into a puncture-resistant box, the cartridge case into a rigid box, and the blood is collected with a swab kit. The footwear impression is photographed only, since nothing is picked up. The firearm stays in place, and the trainee requests safe recovery by a qualified officer.

<figure id="fig-4" class="labnews-gallery-item" markdown="0">
<img src="{{ '/images/research/crime-scene-mr/evidence-tag.jpg' | relative_url }}" alt="Evidence tag number 5 for a knife, listing location, time and collector, with eight container buttons from Photo only to Safe recovery request" loading="lazy">
<figcaption>Figure 4. The evidence tag for item #5, the knife. The location, time, and collector are filled in from the log, and the trainee picks one of eight containers.</figcaption>
</figure>

Two items cannot be seen in normal light, namely, a stain on a wall and a latent print. While the UV light is in hand, the room dims, and sweeping the walls reveals a stain (see Figure 5). The fingerprint kit dusts a surface when the brush is held close to it, and a latent print develops on the bottle (see Figure 6). The print is flagged, marked, scaled, and photographed like any other item, and only after that can it be lifted onto a lift card.

<figure id="fig-5" class="labnews-gallery-item" markdown="0">
<img src="{{ '/images/research/crime-scene-mr/uv-light.jpg' | relative_url }}" alt="Dark room lit by a purple UV beam from a hand-held flashlight, with a pale blue stain glowing on the wall" loading="lazy">
<figcaption>Figure 5. The UV light. The room dims while the light is in hand, and a stain on the wall shows only inside the beam.</figcaption>
</figure>

<figure id="fig-6" class="labnews-gallery-item" markdown="0">
<img src="{{ '/images/research/crime-scene-mr/fingerprint.jpg' | relative_url }}" alt="Close view of a green bottle with a developed fingerprint, next to a flagged handgun and evidence marker 1" loading="lazy">
<figcaption>Figure 6. A latent print developed on the bottle with the fingerprint kit. The handgun beside it already has its flag and marker #1.</figcaption>
</figure>

The session closes with a review opened from the wrist menu (see Figure 7). The Photos page lists the overview, mid-range, and close-up photographs for each marked item, the Inventory page lists every item and its container, and the Custody page asks the trainee to confirm the chain of custody for each collected item. Pressing End session writes the session folder, which holds the event log, the photographs, the head pose, and a report. Dr. Lin described the checklist as an examination menu, and the trainee does not tick any box in it. The menu offers actions, such as opening the briefing or requesting safe recovery, and each action is written to the log. After the session, the report judges each checklist item that applies to the scene from the log, and each judgment points back to the log lines it used. Therefore, the instructor, or Dr. Lin, can check why an item was judged done or missed. In Training mode, the menu also shows each item and its current judgment. In Exam mode, it shows only the actions, so that the menu itself does not give hints.

<figure id="fig-7" class="labnews-gallery-item" markdown="0">
<img src="{{ '/images/research/crime-scene-mr/session-report.jpg' | relative_url }}" alt="Left: Closing review panel listing five items with overview, mid and close photos all yes. Right: session report listing checklist items GO2, PE1 to PE4, PE8 and CL1 to CL3 as Done" loading="lazy">
<figcaption>Figure 7. The end of a tutorial run. Left, the Photos page of the closing review, with the three photographs taken for each marked item. Right, the session report, in which each checklist item is judged from the session log.</figcaption>
</figure>

## Results

There is no user study yet. Version 1 was completed on November 29, 2026, and it runs the tutorial from the briefing to the session report, as shown in the video. It also includes two variants of Dr. Lin's residential burglary (S1), which use the same objects with different layouts (see Figures 8 and 9). In variant A, someone broke the window from outside, reached in to open it, and then searched the drawers. Most of the glass lies inside below the window, under the clothing thrown from the drawers. In variant B, the break-in is staged, since the drawers were searched first and the window was broken from inside afterward. Therefore, most of the glass lies on the exterior sill and a few pieces lie on top of the clothing. Trainees get the same briefing for both variants and do not know which one they are in. The order of the glass and the clothing is what the close-up photographs have to show. We checked both variants on the Quest 3S, and the frame rate stayed at 72 frames per second or more.

<figure id="fig-8" class="labnews-gallery-item" markdown="0">
<img src="{{ '/images/research/crime-scene-mr/s1-variant-a.jpg' | relative_url }}" alt="Room corner with a window rendered on the wall, broken near the latch, a cabinet with open drawers, and clothing on the floor with glass fragments beside it" loading="lazy">
<figcaption>Figure 8. Residential burglary, variant A (real break-in). The window is rendered on a wall. Glass fragments lie on the floor inside, under the clothing from the drawers, and only a few lie on the exterior sill.</figcaption>
</figure>

<figure id="fig-9" class="labnews-gallery-item" markdown="0">
<img src="{{ '/images/research/crime-scene-mr/s1-variant-b.jpg' | relative_url }}" alt="Same room corner from the same viewpoint, with most glass fragments on the exterior window sill and a few on top of the clothing" loading="lazy">
<figcaption>Figure 9. Residential burglary, variant B (staged break-in), from the same viewpoint as Figure 8. Most of the glass lies on the exterior sill, and a few pieces lie on top of the clothing.</figcaption>
</figure>

## What's next

The 41 checklist items are split across four versions, and each version adds features on top of the previous one and can be handed to Dr. Lin for a trial. Version 2 adds scene control and records to the burglary scene, including crime scene tape, an entry log at the door, hazard flags, and statement cards. Version 3 adds people and information with Dr. Lin's apartment scenario, including questions to witnesses, a timeline, and requests to a laboratory or an expert whose results stay pending until the debrief. It also adds a switch that runs the same scene in virtual reality (VR) instead of MR. Version 4 adds the parking lot scenario, which stays outdoors and therefore runs only in VR.

With the MR and VR versions of the same scenes, we plan to ask whether working in the real room changes how students search and document a scene. We also plan to test whether the process data in the log, such as the order of actions and where the trainee looked, can separate experienced investigators from novices. Since the Quest 3S has no eye tracking, head direction will be reported as a proxy for gaze. Sessions with students will need IRB approval first, and session length on the standalone headset (battery, heat, and motion sickness) still has to be measured.
